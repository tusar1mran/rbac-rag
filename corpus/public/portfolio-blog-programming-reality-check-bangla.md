---
title: Blog: প্রোগ্রামিং শেখা শুরু করার আগে যা জানা উচিত
department: Developer Blog
---
Blog post by Tusar Imran. Published 28 Jan 2026. Tags: bangla programming beginner motivation. Read online: https://tusharimran.vercel.app/blog/programming-reality-check-bangla

নতুনদের জন্য সত্যি কথা - কেউ বলে না, কিন্তু জানা দরকার। একজন self-taught developer-এর অভিজ্ঞতা।

আমার ছোট ভাই গতকাল ফোন করল। বলল, "ভাইয়া, প্রোগ্রামিং শিখবো। কোথা থেকে শুরু করব?"

আমি জিজ্ঞেস করলাম, "কেন শিখতে চাও?"

সে বলল, "সবাই বলে প্রোগ্রামিং শিখলে লক্ষ টাকা salary হয়। ৬ মাসে চাকরি পাওয়া যায়।"

তখন আমি ওকে সত্য টা বললাম। আজ তোমাদেরও বলব।

সত্য #১: ৬ মাসে চাকরি - হ্যাঁ, কিন্তু...

হ্যাঁ, ৬ মাসে চাকরি পাওয়া সম্ভব। কিন্তু সেটা নির্ভর করে:

তোমার দিনে কত ঘণ্টা সময় দিতে পারবে?

আমার friend Rahim:

দিনে ২-৩ ঘণ্টা পড়ত

৬ মাসে শেষ করতে পারেনি

১২ মাস লেগেছিল

আমার friend Karim:

দিনে ৮-১০ ঘণ্টা (full-time commitment)

৫ মাসে চাকরি পেয়ে গেল

Reality check:

Part-time (2-3 hrs/day) = 12-18 months

Full-time (8+ hrs/day) = 6-8 months

আগে programming background আছে?

যদি:

✅ Computer Science background থাকে

✅ আগে কিছুটা coding করে থাকো

✅ Logic building-এ ভালো হও

তাহলে দ্রুত শিখতে পারবে।

আমার case:

Applied Math background ছিল

Python একটু জানতাম

তাই JavaScript দ্রুত শিখতে পেরেছি

কোন job খোঁজছো?

Junior Frontend: 6-8 months possible

Full-Stack: 10-12 months realistic

Backend + DevOps: 12-15 months

সত্য #২: "Easy" নয়, কিন্তু "Impossible" ও নয়

আমার শুরুর গল্প

২০২১ সালের জানুয়ারি। First time JavaScript code লিখলাম:

javascript

console . log ( "Hello World" ) ;

ভাবলাম, "Wow! এত সহজ!"

পরের দিন arrays শিখতে গিয়ে মাথা ঘুরে গেল:

javascript

const numbers = [ 1 , 2 , 3 , 4 , 5 ] ;

const doubled = numbers . map ( n => n * 2 ) ;

"এটা কী? Arrow function? map? callback? 😵"

প্রথম ৩ মাস

সত্যি করে বলছি:

প্রথম মাস: মনে হলো "হ্যাঁ পারব!"

দ্বিতীয় মাস: মনে হলো "আমি পারব না"

তৃতীয় মাস: "Quit করে দিই?"

কিন্তু continue করলাম। কারণ?

একটা quote পড়েছিলাম:

"It doesn't get easier, you just get better."

যখন "Click" হলো

৪র্থ মাসে হঠাৎ একদিন async/await বুঝে গেলাম!

javascript

// আগে এটা alien language মনে হতো

async function fetchData ( ) {

try {

const response = await fetch ( 'api/data' ) ;

const data = await response . json ( ) ;

return data ;

} catch ( error ) {

console . error ( error ) ;

}

}

সেদিন ভাবলাম, "Maybe I can actually do this!"

সত্য #৩: Tutorial দেখে শেখা যায় না

আমার biggest mistake

YouTube playlist:

✅ HTML/CSS Complete Course - 8 hours

✅ JavaScript Full Tutorial - 12 hours

✅ React for Beginners - 10 hours

সব দেখলাম। Note নিলাম। বুঝলামও।

তারপর?

Blank page-এ বসে নিজে কিছু বানাতে গেলাম - কিছুই পারলাম না! 😭

যা করলে শিখবে

20% Theory, 80% Practice

আমি যা করলাম:

Concept শিখলাম (Video/Doc)

সাথে সাথে নিজে code করলাম

Mini project বানালাম

আবার concept review করলাম

Example:

Day 1: Arrays শিখলাম

Project: Todo list বানালাম (arrays use করে)

Day 2: Objects শিখলাম

Project: Student database বানালাম

Day 3: Functions শিখলাম

Project: Calculator বানালাম

প্রতিদিন একটা করে mini project!

সত্য #৪: লক্ষ টাকা salary হয় - কিন্তু সবার না

Salary reality check (Bangladesh context)

প্রথম চাকরি (Junior):

Small company: ১৫,০০০ - ২৫,০০০ টাকা

Medium company: ২৫,০০০ - ৪০,০০০ টাকা

Good company: ৪০,০০০ - ৬০,০০০ টাকা

১-২ বছর experience:

Average: ৩৫,০০০ - ৫৫,০০০ টাকা

Good: ৫৫,০০০ - ৮০,০০০ টাকা

৩+ বছর experience:

লক্ষ টাকা+ possible

কিন্তু দক্ষতা লাগবে!

ফ্রিল্যান্সিং-এ

প্রথম ৬ মাস: $০ - $২০০/মাস (struggle period)

১ বছর: $৫০০ - $১৫০০/মাস

২+ বছর: $২০০০+/মাস (যদি consistent হও)

মনে রাখবে: এগুলো average। অনেকে কম, অনেকে বেশি।

সত্য #৫: শুধু code জানলে হবে না

আমি প্রথম interview-তে fail করেছিলাম

Interviewer: "Tell me about yourself."

আমি: "আ... আমি... React জানি... JavaScript জানি..."

Interviewer: "Any projects?"

আমি: "Tutorial follow করে বানিয়েছি..."

Result: Rejected!

কী কী লাগবে?

Technical Skills:

✅ Problem solving

✅ Data structures basics

✅ Git/GitHub

✅ Portfolio projects

Soft Skills:

✅ Communication (English)

✅ Teamwork

✅ Self-learning ability

✅ Problem-solving mindset

আমি পরে এগুলো শিখলাম। দ্বিতীয় interview clear করলাম।

সত্য #৬: বয়স কোনো বাধা নয়

আমার বন্ধুদের examples:

Sumon (23): ভার্সিটিতে পড়ার সময় শুরু করেছিল। ২৪ বছরে junior developer।

Rina (27): BBA করার পর career change। ২৮ বছরে প্রথম job। এখন senior।

Kamal (35): ব্যবসা করত। টান পড়ে programming শুরু। ৩৭ বছরে web developer।

Moral: যেকোনো বয়সেই শুরু করা যায়। শুধু commitment লাগবে।

সত্য #৭: Loneliness আসবে

কেউ বলে না এই কথা

শুরুর দিকে:

বন্ধুরা ঘুরতে যায়, তুমি কোড করো

সবাই মুভি দেখে, তুমি tutorial দেখো

রাতে যখন সবাই ঘুমায়, তুমি bugs fix করো

এটা lonely journey!

আমি কীভাবে cope করেছি?

১. Community join করলাম:

Facebook groups

Discord servers

Local developer meetups

২. Online friends বানালাম:

যারা same journey-তে আছে। একসাথে শিখি, একসাথে grow করি।

৩. Blog লেখা শুরু করলাম:

যা শিখছি তা share করতাম। Connection build হলো।

সত্য #৮: Burnout হবে - এটা normal

আমার burnout story

৬ মাস পর একদিন:

কোড দেখলে বমি পেত

Computer খুলতে ইচ্ছা করত না

"কিছুই পারব না" feeling

৩ দিন কিছুই করলাম না। ঘুমালাম। বই পড়লাম। ঘুরতে গেলাম।

৪র্থ দিন আবার fresh feel করলাম। Coding-এ ফিরে আসলাম।

তোমার যখন হবে

Signs:

Code করতে ভালো লাগছে না

সব frustrating মনে হচ্ছে

Focus করতে পারছো না

Solution:

Break নাও (2-3 days, guilt free!)

অন্য কিছু করো

Nature-এ যাও

Friends/family-র সাথে সময় কাটাও

Then come back stronger!

তোমার জন্য Action Plan

Month 1: Foundation

HTML/CSS basics

JavaScript fundamentals

প্রতিদিন ১টা করে mini project

Month 2-3: Deep Dive

React/Vue শুরু করো

Git শেখো

২-৩টা medium project

Month 4-5: Real Projects

Portfolio website বানাও

৩-৫টা ভালো project

GitHub-এ সব push করো

Month 6: Job Ready

Resume তৈরি করো

LinkedIn optimize করো

Apply শুরু করো

Interview practice করো

আমি যদি আবার শুরু করতাম

তাহলে নিজেকে এই কথাগুলো বলতাম:

"তুই পারবি।

হ্যাঁ, কঠিন হবে। হ্যাঁ, মাঝেমধ্যে quit করতে মন চাইবে। হ্যাঁ, অনেক রাত জাগতে হবে।

কিন্তু...

যখন প্রথম project deploy করবি, যখন প্রথম bug নিজে fix করবি, যখন প্রথম চাকরির offer letter পাবি -

সেই feeling-এর জন্য সব কষ্ট worth it!

Just start। Consistent থাকিস। ভুল করতে ভয় পাবি না।

আর মনে রাখিস - আজকের struggle কালকের strength!

তোর future self proud হবে।

Now go, start coding! 💪"

শেষ কথা

প্রোগ্রামিং শেখা মানে শুধু code লেখা শেখা না। এটা problem solving শেখা, patience develop করা, never give up attitude তৈরি করা।

তুমি যদি:

প্রতিদিন একটু একটু করে শিখো

ভুল থেকে lesson নাও

Consistent থাকো

Community-র সাথে connected থাকো

তাহলে তুমি পারবা!

আর হ্যাঁ, এই journey-তে তুমি একা নও। আমরা সবাই আছি।

শুভকামনা! ❤️

(কোনো প্রশ্ন থাকলে comment করো। সবাইকে reply করার চেষ্টা করব।)
