"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ArrowUp, Square, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LevelBadge } from "@/components/level-badge";
import { Markdown } from "@/components/markdown";
import { Textarea } from "@/components/ui/textarea";
import { ROLES, allowedLevels, type Role } from "@/lib/roles";
import type { ChatMessage, SourceInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

const ROLE_INFO: Record<Role, { label: string; hint: string }> = {
  guest: { label: "Guest", hint: "Public documents only" },
  employee: { label: "Employee", hint: "Public and internal" },
  admin: { label: "Admin / HR", hint: "Everything, including confidential" },
};

const ABOUT_PROMPT = "Tell me about the developer: who Tusar Imran is, their experience, skills and notable projects.";

const SAMPLES = [
  "How many days of annual leave do I get?",
  "How many days a week can I work from home?",
  "What is the salary range for a senior engineer?",
  "What discount can an account manager approve?",
];

function Sources({ sources, open, setOpen }: { sources: SourceInfo[]; open: number | null; setOpen: (n: number | null) => void }) {
  const active = sources.find((s) => s.n === open);
  return (
    <div className="mt-3 border-t pt-3">
      <div className="mb-2 text-xs font-medium text-muted-foreground">Sources</div>
      <div className="flex flex-wrap gap-2">
        {sources.map((s) => (
          <button
            key={s.n}
            type="button"
            onClick={() => setOpen(open === s.n ? null : s.n)}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors hover:bg-muted",
              open === s.n && "border-primary bg-muted",
            )}
          >
            <span className="flex size-4 items-center justify-center rounded bg-primary/10 text-[10px] font-semibold text-primary">{s.n}</span>
            <span className="max-w-40 truncate font-medium sm:max-w-56">{s.title}</span>
            <LevelBadge level={s.accessLevel} />
          </button>
        ))}
      </div>
      {active && (
        <div className="mt-2 rounded-xl bg-muted/60 p-4 text-sm leading-relaxed text-muted-foreground">
          <div className="mb-1 flex items-center gap-2 font-medium text-foreground">
            {active.title} <span className="font-normal text-muted-foreground">section {active.chunkIndex + 1}</span>
            <span className="ml-auto font-normal text-muted-foreground">match {(active.similarity * 100).toFixed(0)}%</span>
          </div>
          {active.excerpt}
        </div>
      )}
    </div>
  );
}

function AboutShortcut({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
    >
      <UserRound className="size-4" />
      About the developer
    </button>
  );
}

function Avatar() {
  return <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold">A</div>;
}

function Bubble({ m }: { m: ChatMessage }) {
  const [open, setOpen] = useState<number | null>(null);
  const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
  const sources = m.parts.find((p) => p.type === "data-sources")?.data ?? [];

  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] whitespace-pre-wrap break-words rounded-3xl bg-muted px-4 py-2.5 text-base sm:max-w-[80%] sm:px-5 sm:py-3 leading-7">{text}</div>
      </div>
    );
  }
  return (
    <div className="flex gap-3 sm:gap-4">
      <Avatar />
      <div className="min-w-0 flex-1 break-words text-base leading-7">
        {text ? (
          <Markdown text={text} onCite={setOpen} />
        ) : (
          <Typing />
        )}
        {sources.length > 0 && <Sources sources={sources} open={open} setOpen={setOpen} />}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex gap-1.5 py-2" aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </div>
  );
}

function Composer(props: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onStop: () => void;
  busy: boolean;
  placeholder: string;
  big?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function grow() {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }

  return (
    <form
      className="flex items-end gap-2 rounded-3xl border bg-card p-1.5 pl-4 shadow-sm sm:p-2 sm:pl-5 transition-shadow focus-within:shadow-md"
      onSubmit={(e) => {
        e.preventDefault();
        props.onSend();
        requestAnimationFrame(grow);
      }}
    >
      <Textarea
        ref={ref}
        value={props.value}
        onChange={(e) => {
          props.onChange(e.target.value);
          grow();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            props.onSend();
            requestAnimationFrame(grow);
          }
        }}
        rows={1}
        maxLength={1000}
        autoFocus
        placeholder={props.placeholder}
        aria-label="Your question"
        className={cn(
          "min-h-0 flex-1 resize-none border-0 bg-transparent px-0 py-2.5 text-base shadow-none focus-visible:ring-0 md:text-base dark:bg-transparent",
          props.big ? "max-h-56 py-3.5 text-lg md:text-lg" : "max-h-56",
        )}
      />
      {props.busy ? (
        <button
          type="button"
          onClick={props.onStop}
          aria-label="Stop generating"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <Square className="size-4 fill-current" />
        </button>
      ) : (
        <button
          type="submit"
          disabled={!props.value.trim()}
          aria-label="Send"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-30"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </form>
  );
}

export function Chat() {
  const [role, setRole] = useState<Role>("guest");
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, setMessages, stop, error } = useChat<ChatMessage>({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const busy = status === "submitted" || status === "streaming";
  const last = messages[messages.length - 1];
  const empty = messages.length === 0;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, status]);

  function switchRole(r: Role) {
    if (r === role) return;
    setRole(r);
    setMessages([]); // never show answers produced under a different role
  }

  function ask(text: string) {
    if (!text.trim() || busy) return;
    sendMessage({ text: text.trim() }, { body: { role } });
    setInput("");
  }

  const composer = (big: boolean) => (
    <Composer
      big={big}
      value={input}
      onChange={setInput}
      onSend={() => ask(input)}
      onStop={() => stop()}
      busy={busy}
      placeholder={`Message as ${ROLE_INFO[role].label}...`}
    />
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 sm:px-4">
          <div className="flex w-full rounded-lg border bg-muted/40 p-0.5 sm:inline-flex sm:w-auto" role="radiogroup" aria-label="Demo role">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={r === role}
                onClick={() => switchRole(r)}
                className={cn(
                  "flex-1 rounded-md px-2 py-2 text-sm transition-colors sm:flex-none sm:px-3.5 sm:py-1.5",
                  r === role ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {ROLE_INFO[r].label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:ml-auto">
            <span>{ROLE_INFO[role].hint}:</span>
            {allowedLevels(role).map((l) => (
              <LevelBadge key={l} level={l} />
            ))}
          </div>
        </div>
      </div>

      {empty ? (
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-4 pb-10 sm:gap-8 sm:pb-16">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">What can I help with?</h1>
            <p className="text-sm text-muted-foreground">
              Answers only use documents the <b>{ROLE_INFO[role].label}</b> role can read.
            </p>
          </div>
          <div className="w-full">{composer(true)}</div>
          <div className="flex flex-wrap justify-center gap-2">
            <AboutShortcut onClick={() => ask(ABOUT_PROMPT)} />
            {SAMPLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="rounded-2xl border px-4 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:rounded-full"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-3 py-6 sm:gap-8 sm:px-4 sm:py-8">
              {messages.map((m) => (
                <Bubble key={m.id} m={m} />
              ))}
              {status === "submitted" && last?.role === "user" && (
                <div className="flex gap-4">
                  <Avatar />
                  <Typing />
                </div>
              )}
              {error && (
                <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  Something went wrong. The model may be busy or over its quota. Try again shortly.
                </p>
              )}
              <div ref={endRef} />
            </div>
          </div>
          <div className="mx-auto w-full max-w-3xl px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-4">
            <div className="mb-2 flex">
              <AboutShortcut onClick={() => ask(ABOUT_PROMPT)} disabled={busy} />
            </div>
            {composer(false)}
            <p className="mt-2 text-center text-xs text-muted-foreground">Answers can be wrong. Check the cited sources.</p>
          </div>
        </>
      )}
    </div>
  );
}
