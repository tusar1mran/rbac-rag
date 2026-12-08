"use client";

import { useCallback, useEffect, useState } from "react";
import { LevelBadge } from "@/components/level-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LEVELS, type AccessLevel } from "@/lib/roles";

type Doc = { id: string; title: string; department: string; accessLevel: AccessLevel; sourceFile: string | null; chunks: number };
type Notice = { kind: "ok" | "error"; text: string } | null;

const MAX_FILE_BYTES = 200_000;
const LEVEL_HELP: Record<AccessLevel, string> = {
  public: "Everyone, including guests",
  internal: "Employees and admins",
  confidential: "Admins only",
};
const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

async function fetchDocs(token: string) {
  const res = await fetch("/api/documents", { headers: token ? { "x-admin-token": token } : {} });
  if (res.status === 401 || res.status === 403) return { status: res.status };
  return { status: res.status, ...(await res.json()) };
}

export function Dashboard() {
  const [token, setToken] = useState("");
  const [needsToken, setNeedsToken] = useState(false);
  const [docs, setDocs] = useState<Doc[]>([]);
  const [embedder, setEmbedder] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState<AccessLevel>("internal");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const headers = useCallback(
    (extra?: Record<string, string>) => ({ ...(token ? { "x-admin-token": token } : {}), ...extra }),
    [token],
  );

  type ListResult = { status: number; documents?: Doc[]; embedder?: string; tokenRequired?: boolean };

  const apply = useCallback((r: ListResult, hadToken: boolean) => {
    if (r.status === 401 || r.status === 403) {
      setNeedsToken(true);
    } else {
      setNeedsToken(!!r.tokenRequired && !hadToken);
      setDocs(r.documents ?? []);
      setEmbedder(r.embedder ?? "");
    }
    setLoaded(true);
  }, []);

  // Manual reload (Unlock button, after upload or delete) using the current token.
  const load = useCallback(async () => {
    apply(await fetchDocs(token), !!token);
  }, [apply, token]);

  // Initial load only; typing a token must not trigger requests.
  useEffect(() => {
    let live = true;
    fetchDocs("").then((r) => live && apply(r, false));
    return () => {
      live = false;
    };
  }, [apply]);

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!/\.(md|txt)$/i.test(file.name)) return setNotice({ kind: "error", text: "Only .md and .txt files are supported." });
    if (file.size > MAX_FILE_BYTES) return setNotice({ kind: "error", text: "That file is over 200 KB." });
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result ?? "");
      // Drop front matter if present; the form fields carry title and department.
      const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      setText(fm ? fm[2] : raw);
      setFileName(file.name);
      if (!title) setTitle(file.name.replace(/\.(md|txt)$/i, "").replace(/[-_]+/g, " "));
      setNotice(null);
    };
    reader.readAsText(file);
  }

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: headers({ "content-type": "application/json" }),
        body: JSON.stringify({ title, department, level, text }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) setNeedsToken(true);
        setNotice({ kind: "error", text: data.error ?? "Upload failed." });
        return;
      }
      setNotice({ kind: "ok", text: `Indexed "${data.title}" as ${data.level}: ${data.chunks} sections.` });
      setTitle("");
      setText("");
      setFileName(null);
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (confirmId !== id) {
      setConfirmId(id);
      return;
    }
    setConfirmId(null);
    const res = await fetch(`/api/documents/${encodeURIComponent(id)}`, { method: "DELETE", headers: headers() });
    setNotice(res.ok ? { kind: "ok", text: "Document removed from Pinecone and the corpus folder." } : { kind: "error", text: "Could not delete." });
    await load();
  }

  const counts = LEVELS.map((l) => ({ level: l, docs: docs.filter((d) => d.accessLevel === l).length }));
  const totalChunks = docs.reduce((n, d) => n + d.chunks, 0);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-3 py-6 sm:px-4 sm:py-8">
      <div>
        <h1 className="text-2xl font-semibold">Document dashboard</h1>
        <p className="text-sm text-muted-foreground">Upload documents, choose who can read them, and manage what the chat can see.</p>
      </div>

      {needsToken && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Admin token required</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 sm:flex-row">
            <Input type="password" autoComplete="off" placeholder="ADMIN_TOKEN" value={token} onChange={(e) => setToken(e.target.value)} />
            <Button type="button" onClick={() => void load()}>
              Unlock
            </Button>
          </CardContent>
        </Card>
      )}

      {notice && (
        <p
          role={notice.kind === "error" ? "alert" : "status"}
          className={`rounded-lg border px-3 py-2 text-sm ${notice.kind === "error" ? "border-destructive/30 bg-destructive/10 text-destructive" : "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"}`}
        >
          {notice.text}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {counts.map((c) => (
          <Card key={c.level}>
            <CardContent className="space-y-1 pt-4">
              <LevelBadge level={c.level} />
              <div className="text-2xl font-semibold">{c.docs}</div>
              <div className="text-xs text-muted-foreground">documents</div>
            </CardContent>
          </Card>
        ))}
        <Card>
          <CardContent className="space-y-1 pt-4">
            <div className="text-xs text-muted-foreground">Indexed sections</div>
            <div className="text-2xl font-semibold">{totalChunks}</div>
            <div className="truncate text-xs text-muted-foreground" title={embedder}>
              {embedder || "no index yet"}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Upload a document</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={upload} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="file">File (.md or .txt, up to 200 KB)</Label>
                <label
                  htmlFor="file"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    onFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed px-3 py-6 text-center text-sm transition-colors focus-within:ring-[3px] focus-within:ring-ring/50 ${dragging ? "border-primary bg-primary/5" : "border-input hover:bg-muted/50"}`}
                >
                  <span className="font-medium">{fileName ?? "Drag and drop a file here"}</span>
                  <span className="text-xs text-muted-foreground">{fileName ? "Drop or choose another file to replace it" : "or click to choose a .md or .txt file"}</span>
                  <input id="file" type="file" className="sr-only" accept=".md,.txt,text/plain,text/markdown" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
                </label>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="dept">Department</Label>
                  <Input id="dept" value={department} onChange={(e) => setDepartment(e.target.value)} maxLength={60} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="level">Access level</Label>
                  <select id="level" className={selectClass} value={level} onChange={(e) => setLevel(e.target.value as AccessLevel)}>
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{LEVEL_HELP[level]}</p>
              <div className="space-y-1.5">
                <Label htmlFor="text">Content (use ## headings to split into sections)</Label>
                <Textarea id="text" rows={8} value={text} onChange={(e) => setText(e.target.value)} required minLength={20} maxLength={200_000} />
              </div>
              <p className="rounded-md bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                The text is stored and embedded by Pinecone (US region), and relevant sections are sent to Google (Gemini) when answering. Upload only anonymised or synthetic content. No customer data or production extracts.
              </p>
              <Button type="submit" disabled={busy || !title || !department || text.length < 20} className="w-full">
                {busy ? "Indexing..." : "Upload and index"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-sm">Documents ({docs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {!loaded ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : docs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No documents yet. Upload one, or add files to corpus/ and run npm run seed.</p>
            ) : (
              <ul className="divide-y">
                {docs.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2.5">
                    <div className="min-w-0 flex-1 basis-full sm:basis-0">
                      <div className="truncate text-sm font-medium">{d.title}</div>
                      <div className="truncate text-xs text-muted-foreground">
                        {d.department} · {d.chunks} sections{d.sourceFile ? ` · corpus/${d.sourceFile}` : ""}
                      </div>
                    </div>
                    <LevelBadge level={d.accessLevel} />
                    <Button
                      size="sm"
                      variant={confirmId === d.id ? "destructive" : "ghost"}
                      onClick={() => void remove(d.id)}
                      onBlur={() => setConfirmId(null)}
                    >
                      {confirmId === d.id ? "Confirm delete" : "Delete"}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
