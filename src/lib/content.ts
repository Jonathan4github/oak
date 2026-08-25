/**
 * All editorial content for the site. Kept in one typed module so copy can be
 * updated without touching component code (and so it can later be swapped for
 * a CMS without changing a single page).
 */

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  detail: string;
  outcomes: string[];
  ages: string;
  format: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "one-to-one-tutoring",
    title: "One-to-One Tutoring",
    blurb: "A dedicated tutor, a personalised plan, and undivided attention every session.",
    detail:
      "Our flagship programme. We assess your child, build a learning plan around the gaps we find, and pair them with one professional tutor who stays with them. Lessons are live, online and fully personalised — no recorded videos, no rotating strangers.",
    outcomes: ["A tutor matched to your child's level, goals and personality", "A written learning plan you can see", "Timely progress feedback after every block of lessons"],
    ages: "Pre-K – Grade 12",
    format: "Live online, 1:1",
    featured: true,
  },
  {
    slug: "reading-intervention",
    title: "Reading Intervention",
    blurb: "Evidence-based literacy support for children who have fallen behind — or never quite took off.",
    detail:
      "Led by our founder, a Reading Strategist with 15+ years in literacy. We diagnose exactly where decoding, fluency or comprehension breaks down, then rebuild it systematically. This is the programme parents most often tell us changed everything.",
    outcomes: ["A full reading diagnostic before we teach anything", "Systematic phonics, fluency and comprehension work", "Children who choose to read, not children who are made to"],
    ages: "Pre-K – Grade 8",
    format: "Live online, 1:1",
    featured: true,
  },
  {
    slug: "exam-preparation",
    title: "Exam Preparation",
    blurb: "Targeted preparation for Common Entrance, 11+, IGCSE, GCSE, SAT and school entrance tests.",
    detail:
      "We work backwards from the exam. Past papers, question-type drilling, timing practice and exam technique — combined with the subject teaching needed to close real gaps rather than paper over them.",
    outcomes: ["A realistic baseline score before you commit", "Weekly timed practice with marked feedback", "Exam-day technique and pressure management"],
    ages: "Grade 4 – Grade 12",
    format: "Live online, 1:1 or small group",
    featured: true,
  },
  {
    slug: "group-classes",
    title: "Group Classes",
    blurb: "Small, carefully-levelled groups where children learn with — and from — their peers.",
    detail:
      "Capped groups of similar ability and age. Ideal for children who thrive on discussion, for families enrolling siblings, and for subjects like public speaking and creative writing where an audience matters.",
    outcomes: ["Peer motivation without the noise of a full classroom", "A lower per-child cost than 1:1", "The same tutor and plan continuity as our 1:1 work"],
    ages: "Grade 1 – Grade 12",
    format: "Live online, small group",
  },
  {
    slug: "summer-bootcamp",
    title: "Summer Bootcamp",
    blurb: "An intensive holiday programme that turns the long break into a genuine leap forward.",
    detail:
      "Holidays are when learning quietly slips. Our bootcamps keep children sharp with a themed, project-led programme — writing, reasoning, coding and reading — that feels nothing like extra school.",
    outcomes: ["No summer learning loss", "A finished project your child is proud of", "A confident start to the new academic year"],
    ages: "Pre-K – Grade 12",
    format: "Live online, cohort-based",
  },
  {
    slug: "creative-writing",
    title: "Creative Writing",
    blurb: "From reluctant writer to published young author.",
    detail:
      "Children plan, draft, edit and finish real pieces of writing. Many of our writers go on to publish through our Funstories Reading & Writing Club — and there is nothing like holding your own book to change how a child sees themselves.",
    outcomes: ["Structure, voice and vocabulary taught explicitly", "A finished, edited body of work", "Opportunities to publish and present"],
    ages: "Grade 2 – Grade 12",
    format: "Live online, 1:1 or small group",
  },
  {
    slug: "public-speaking",
    title: "Public Speaking",
    blurb: "The confidence to stand up, speak clearly and be heard.",
    detail:
      "Breathing, posture, pacing, eye contact and structure — taught in small, safe groups with regular low-stakes performance. Parents consistently tell us this is the skill that shows up everywhere else.",
    outcomes: ["Speeches delivered without notes", "Poise under questioning", "Visible confidence in class participation"],
    ages: "Grade 2 – Grade 12",
    format: "Live online, small group",
  },
  {
    slug: "homework-support",
    title: "Homework Support",
    blurb: "Supervised, structured after-school sessions — so evenings stop being a battle.",
    detail:
      "A tutor works alongside your child through their school homework, teaching the method rather than handing over answers, and flags the gaps we spot back to you.",
    outcomes: ["Homework finished, understood and on time", "Weekly notes on recurring gaps", "Calmer evenings at home"],
    ages: "Grade 1 – Grade 12",
    format: "Live online, 1:1",
  },
  {
    slug: "teacher-training",
    title: "Teacher Training",
    blurb: "Practical, research-informed professional development for teaching teams.",
    detail:
      "Workshops and CPD programmes for schools and educator groups, delivered by a TESOL-certified, Microsoft Innovative Educator Expert. Strategies teachers can use in Monday's lesson, not theory they will forget by Friday.",
    outcomes: ["Classroom-ready literacy and instructional strategies", "Follow-up coaching, not one-off talks", "Measured change in learner outcomes"],
    ages: "Educators",
    format: "Online or on-site workshops",
  },
  {
    slug: "school-consultancy",
    title: "School Consultancy",
    blurb: "Curriculum, literacy and instructional design support for schools.",
    detail:
      "We partner with school leadership to audit provision, design curriculum and literacy frameworks, and build the systems that make good teaching repeatable across a whole school.",
    outcomes: ["An honest audit of current provision", "A curriculum or literacy framework built for your context", "Implementation support, not just a report"],
    ages: "Schools",
    format: "Consultancy engagement",
  },
  {
    slug: "parent-coaching",
    title: "Parent Coaching",
    blurb: "Practical guidance so you can support learning at home with confidence.",
    detail:
      "You do not need to become a teacher. You need to know what to say, what to stop saying, and what ten minutes a day actually looks like. That is what we coach.",
    outcomes: ["A realistic home-support routine", "Language that builds confidence instead of anxiety", "Clarity on when to worry and when not to"],
    ages: "Parents & guardians",
    format: "1:1 coaching sessions",
  },
];

export const subjects = [
  "Mathematics", "English", "Science", "Further Maths", "Physics", "Chemistry",
  "Reading & Literacy", "Creative Writing", "Handwriting", "Verbal & Non-Verbal Reasoning",
  "Coding", "Public Speaking", "Yoruba", "Igbo", "French", "Homework Support",
];

export const examBoards = ["Common Entrance", "11+", "IGCSE", "GCSE", "SAT", "School entrance tests"];

export const curricula = ["Nigerian (UBE/WAEC)", "British (National Curriculum)", "American", "IB", "Montessori", "Other / not sure"];

/** PLACEHOLDER FIGURES — replace with Oak Academy's audited numbers before launch. */
export const stats = [
  { value: 500, suffix: "+", label: "Children supported", note: "across Nigeria, the UK and the US" },
  { value: 40, suffix: "+", label: "Professional tutors", note: "vetted, trained and matched by hand" },
  { value: 15, suffix: "+", label: "Years in education", note: "led by our founder since 2010" },
  { value: 98, suffix: "%", label: "Parents who continue", note: "after their first term with us" },
];

export const values = [
  { title: "Excellence", body: "We hold every lesson, every tutor and every progress report to a standard we would accept for our own children." },
  { title: "Innovation", body: "Evidence-based teaching, thoughtfully paired with technology that makes learning clearer — never noisier." },
  { title: "Integrity", body: "Honest assessments, honest progress updates, and honest advice — even when it means telling you your child does not need us." },
];

export const whyTrustUs = [
  { title: "Personalised, not packaged", body: "Every plan starts with your child's actual gaps and goals, not a syllabus we bought off a shelf." },
  { title: "A safe place to be wrong", body: "Our child-friendly, learner-centred sessions make it safe to ask questions, make mistakes and grow at their own pace." },
  { title: "Confidence, not just marks", body: "Beyond grades, we build critical thinking, self-belief and a genuine love of learning that outlasts any exam." },
  { title: "Consistency you can count on", body: "The same tutor, week after week, so a real learning relationship has time to form." },
  { title: "You are never in the dark", body: "Timely feedback and progress updates tell you what is going well and where more support is needed." },
  { title: "Peace of mind", body: "Experienced, passionate, vetted educators — so the one thing you never have to worry about is the tutoring." },
];

export const process = [
  { step: "01", title: "Free consultation", body: "We talk through your child's strengths, struggles and goals — and identify the real gap, which is often not the one you came in with." },
  { step: "02", title: "Diagnostic & plan", body: "We assess your child's current level and write a personalised learning plan you can actually read." },
  { step: "03", title: "The right match", body: "We hand-match a professional tutor to your child's level, goals and personality — then keep them consistent." },
  { step: "04", title: "Learn & track", body: "Live personalised lessons, purposeful practice, and timely progress updates so you always know where things stand." },
];

export type Testimonial = { quote: string; author: string; role: string; image?: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "I can personally attest to the quality of work being done by Oak Academy. Customer service is topnotch, professionalism is exceptional and nothing but world class standard. A trial will get you hooked for life.",
    author: "Mrs A.",
    role: "Parent — Lagos, Nigeria",
  },
  {
    quote:
      "I was at Eri's school yesterday for their open day. Her teacher commented that her reading has greatly improved. Thank you ma.",
    author: "Eri's mother",
    role: "Parent — Reading Intervention",
  },
  {
    quote:
      "See your student this week during the career day in his school. My son couldn't do this before. The reading program you organised brought out the best in my son.",
    author: "Parent",
    role: "Reading Intervention",
  },
  {
    quote:
      "She had a good time in class today. She kept telling everyone that cared to listen to her that her reading coach is Mrs Omole.",
    author: "Parent",
    role: "Reading Intervention",
  },
  {
    quote: "A little feedback: Leon said he likes both his teachers. Thank you guys for your services.",
    author: "Leon's mother",
    role: "Parent — U.S.A.",
  },
  {
    quote: "Thanks for shaping the lives of our young ones.",
    author: "Parent",
    role: "Funstories Reading Club",
  },
];

/** Screenshots of real parent messages, lightly redacted by the Oak Academy team. */
export const proofImages = [
  { src: "/media/proof/msg-6.jpg", alt: "Parent message: her reading has greatly improved after open day" },
  { src: "/media/proof/msg-3.jpg", alt: "Parent message thanking Mrs Omole after a reading class" },
  { src: "/media/proof/msg-2.jpg", alt: "Parent message about a son's career day after the reading programme" },
  { src: "/media/proof/msg-7.jpg", alt: "Parent message: world class standard, a trial will get you hooked for life" },
  { src: "/media/proof/msg-4.jpg", alt: "Parent message from the U.S.A. praising both teachers" },
  { src: "/media/proof/msg-1.jpg", alt: "Parent message: thanks for shaping the lives of our young ones" },
  { src: "/media/proof/msg-9.jpg", alt: "Parent message about a nine year old agreeing to the tutoring class" },
  { src: "/media/proof/msg-8.jpg", alt: "Parent enquiry about summer writing activities" },
];

export type SuccessStory = { name: string; age: string; programme: string; before: string; after: string; window: string };

/** PLACEHOLDER STORIES — structure is real, details should be confirmed with parents before launch. */
export const successStories: SuccessStory[] = [
  {
    name: "Eri",
    age: "Grade 3",
    programme: "Reading Intervention",
    before: "Avoided reading aloud, guessed at unfamiliar words, and dreaded literacy homework.",
    after: "Her class teacher raised her improvement unprompted at the school open day. She now reads for pleasure.",
    window: "One term",
  },
  {
    name: "Tomiwa",
    age: "Grade 5",
    programme: "Reading Intervention",
    before: "Could not read a short passage confidently in front of others.",
    after: "Stood up and presented at his school's career day — something his mother says he simply could not do before.",
    window: "Two terms",
  },
  {
    name: "Leon",
    age: "Grade 4",
    programme: "One-to-One Tutoring (U.S.A.)",
    before: "Disengaged in online lessons and reluctant to join sessions.",
    after: "Looks forward to lessons and has built a genuine relationship with both of his tutors.",
    window: "Ongoing",
  },
];

export const videos = [
  {
    src: "/media/video/intro.mp4",
    poster: "/media/video/intro-poster.jpg",
    title: "Meet Oak Academy",
    caption: "A short introduction to who we are and how we work with your child.",
  },
  {
    src: "/media/video/story-1.mp4",
    poster: "/media/video/story-1-poster.jpg",
    title: "Inside a lesson",
    caption: "What personalised, learner-centred tutoring actually looks like.",
  },
  {
    src: "/media/video/story-2.mp4",
    poster: "/media/video/story-2-poster.jpg",
    title: "From our learners",
    caption: "The moments that remind us why this work matters.",
  },
];

export type Faq = { q: string; a: string; group: string };

export const faqs: Faq[] = [
  { group: "Matching", q: "How do you choose a tutor for my child?", a: "We match your child with a suitable professional tutor based on their learning needs, level, goals and personality." },
  { group: "Matching", q: "Will my child have the same tutor consistently?", a: "Yes. We prioritise consistency so your child can build a strong learning relationship with their tutor." },
  { group: "Matching", q: "What if my child doesn't connect with the tutor?", a: "We listen to your feedback and can review the match to ensure your child gets the support they need." },
  { group: "Who we teach", q: "Do you teach children who are struggling academically?", a: "Absolutely. We identify learning gaps and provide personalised support to help children build understanding and confidence." },
  { group: "Who we teach", q: "Do you also teach children who are already doing well?", a: "Yes. We can help strong learners consolidate their skills, stretch their abilities and prepare for higher academic demands." },
  { group: "Who we teach", q: "What age groups do you teach?", a: "We support learners from Pre-K through Grade 12, depending on the programme and subject." },
  { group: "Who we teach", q: "My child seems fine at school. Why would I need a tutor?", a: "Tutoring isn't only for children who are struggling. The right support can strengthen foundations, build confidence, prevent learning gaps and help children reach their potential." },
  { group: "Lessons", q: "Which subjects do you offer?", a: "We offer support across core subjects and selected specialist areas, including English, Mathematics, Science, literacy, coding, handwriting, reasoning and exam preparation." },
  { group: "Lessons", q: "Are the lessons online or physical?", a: "We primarily offer online personalised tutoring, making it convenient for busy families." },
  { group: "Lessons", q: "How long is each tutoring session?", a: "Session duration depends on your child's age, needs, subject and agreed programme." },
  { group: "Lessons", q: "Do you give homework?", a: "Where appropriate, tutors provide purposeful practice activities to reinforce what has been taught." },
  { group: "Progress", q: "How will I know if my child is improving?", a: "Parents receive timely feedback and progress updates so you know what your child is doing well and where further support is needed." },
  { group: "Progress", q: "Can you prepare my child for an examination?", a: "Yes. We provide targeted preparation for relevant school and entrance examinations based on the child's needs." },
  { group: "Getting started", q: "Can I enrol more than one child?", a: "Absolutely. We can create appropriate learning plans for each child, and family enrolment options may be available." },
  { group: "Getting started", q: "How quickly can my child start?", a: "We aim to match your child with the right tutor and get them started within 48 hours of completing the consultation and confirming the programme." },
  { group: "Getting started", q: "How much does tutoring cost?", a: "Fees depend on the level, subject, frequency and type of support required. Contact us for a personalised recommendation." },
  { group: "Getting started", q: "What makes Oak Academy different from finding a tutor myself?", a: "We don't simply connect you with a tutor. We help identify your child's needs, match them with a suitable professional and monitor the learning journey." },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  date: string;
  body: string[];
};

/** PLACEHOLDER ARTICLES — written in Oak Academy's voice, ready to be replaced or expanded. */
export const posts: Post[] = [
  {
    slug: "reading-gap-signs",
    title: "Five quiet signs your child has a reading gap",
    excerpt:
      "Most reading difficulties do not announce themselves. They hide behind good behaviour, strong memory and a child who has learned how to look like they are coping.",
    category: "Literacy",
    readingTime: "6 min read",
    date: "2026-07-14",
    body: [
      "By the time a reading gap shows up in a school report, it has usually been there for a while. Children are remarkably good at hiding it — memorising the words on a page after hearing them once, watching a sibling's finger to know where to look, or simply being quiet enough that nobody asks them to read aloud.",
      "The first sign is avoidance. A child who suddenly needs the toilet at reading time, who loses their book, who would rather be told off than read a paragraph, is telling you something. Avoidance is almost never laziness. It is self-protection.",
      "The second is guessing. Watch what happens at an unfamiliar word. A confident reader slows down and works through it. A child with a decoding gap looks at the first letter, glances at the picture, and produces a word that starts correctly and means something entirely different.",
      "The third is fluency without comprehension. Some children read beautifully aloud and cannot tell you a single thing about what they just read. All of their attention went into producing the sounds, leaving nothing for meaning.",
      "The fourth is a widening gap between spoken and written vocabulary. If your child talks about ideas far more sophisticated than anything they will write down, writing has become a place where they feel exposed.",
      "The fifth is the one parents notice last: a change in how your child talks about themselves. \"I'm just not a reader.\" \"I'm the slow one.\" A child who has decided reading is not for them will work quite hard to prove themselves right.",
      "None of these are permanent. Every one of them responds to systematic, diagnostic teaching — the kind that finds out precisely where the breakdown is instead of simply doing more reading. If two or more of these sound familiar, that is worth a conversation.",
    ],
  },
  {
    slug: "tutoring-is-not-remedial",
    title: "Tutoring is not remedial. It is strategic.",
    excerpt:
      "The most common reason parents delay getting support is that their child is 'doing fine'. Here is why that is exactly the moment support pays the most.",
    category: "Parenting",
    readingTime: "5 min read",
    date: "2026-06-02",
    body: [
      "There is a stubborn idea that tutoring is what you do when something has gone wrong. It is the academic equivalent of a trip to the dentist after the toothache has already started.",
      "The families who get the most out of Oak Academy tend to be the ones who came to us when nothing was obviously wrong. Their children were coping. The reports said 'satisfactory'. And that word — satisfactory — is precisely the problem.",
      "A child coasting at the middle of their class is not being stretched. They are learning that school is something you get through rather than something you engage with. The habits that forms are far harder to undo at fifteen than at nine.",
      "Strategic tutoring does three things that remedial tutoring cannot. It builds depth in the foundations that later work depends on, before the cracks appear. It stretches a capable child into genuinely difficult material, where real thinking happens. And it protects confidence at the transition points — new school, new curriculum, first public exams — where even strong learners wobble.",
      "This is also why we will occasionally tell a parent that their child does not need us right now. If a child is being stretched well at school, has a subject they love, and is reading for pleasure, our honest advice is to protect that and save your money.",
      "But if your child is fine and bored, or fine and anxious, or fine and quietly avoiding one particular subject — that is not a reason to wait. That is the whole opportunity.",
    ],
  },
  {
    slug: "ten-minutes-at-home",
    title: "The ten minutes at home that matter most",
    excerpt:
      "You do not need to become your child's teacher. You need ten consistent minutes and a much shorter list of things to say than you think.",
    category: "At home",
    readingTime: "4 min read",
    date: "2026-05-09",
    body: [
      "Parents ask us constantly what they should be doing at home. The honest answer is: much less than you fear, but much more consistently than you are probably managing.",
      "Ten minutes a day, at roughly the same time, beats an hour on Sunday every single time. Consistency is what builds the habit, and the habit is what does the work.",
      "In those ten minutes, resist the urge to teach. Your job is not to explain fractions. Your job is to be interested. Ask what the hardest part was. Ask them to teach you something from today. Sit quietly while they read and let the silence do its job.",
      "There is a short list of phrases worth retiring. \"You're so clever\" ties self-worth to a fixed trait, and a clever child who finds something hard concludes they must not be clever after all. \"Just try harder\" is heard as \"you are not trying\", which is rarely true. And finishing their sentence when they hesitate over a word removes exactly the struggle that builds the skill.",
      "Replace them with process language. \"That looked hard and you stayed with it.\" \"How did you work that out?\" \"What would you try next time?\" These sound small. Over a school year they are not small at all.",
      "And when the ten minutes goes badly — because some days it will — end it early and warmly. A short good session tomorrow is worth far more than a long bad one tonight.",
    ],
  },
  {
    slug: "choosing-a-tutor",
    title: "What to ask before you hire any tutor",
    excerpt:
      "Qualifications tell you what a tutor knows. These questions tell you whether they can actually teach your child.",
    category: "Choosing support",
    readingTime: "5 min read",
    date: "2026-04-21",
    body: [
      "Most parents choosing a tutor ask about subject knowledge and price. Both matter, and neither predicts whether your child will improve.",
      "Start with assessment. Ask: how will you find out what my child actually needs? A tutor who plans to start at chapter one of a textbook has already told you they will be teaching a syllabus rather than a child.",
      "Then ask about the plan. Any competent tutor should be able to describe, in plain language, what the first six weeks look like and what should be different at the end of them. Vagueness here is not humility. It is the absence of a plan.",
      "Ask how you will hear about progress, and how often. \"I'll let you know if there are problems\" is not a reporting system. You should expect to know what is going well, what is not, and what changed as a result.",
      "Ask what happens if it is not working. A good answer involves reviewing the match, changing the approach, or being honest that a different kind of support is needed. A defensive answer tells you what the next difficult conversation will be like.",
      "Finally, ask about consistency. Will this same person teach my child every week? Agencies that rotate tutors are optimising for their own scheduling, not your child's learning relationship.",
      "This is the standard we hold ourselves to, and it is the reason we assess, plan, match by hand and keep tutors consistent. If another provider answers these five questions better than we do, hire them — your child is the point.",
    ],
  },
];

export const founder = {
  name: "Foluso Omole",
  role: "Founder & Lead Educational Consultant",
  credentials: [
    "TESOL-certified educator",
    "Licensed teacher, TRCN Nigeria",
    "Microsoft Innovative Educator Expert (MIEE)",
    "Microsoft Certified Educator (MCE)",
  ],
  bio: [
    "Foluso Omole is an Educational Consultant, Reading Strategist, Instructional Designer and the Founder of Oak Academy — an educational consulting and tutoring organisation committed to helping children achieve academic excellence through personalised, learner-centred support. She is also the Founder of Funstories Reading Club, an online literacy community dedicated to raising confident readers, writers and lifelong learners.",
    "With over 15 years of experience in education, Foluso has worked with children, parents, teachers and schools to improve literacy, strengthen learning outcomes and build children's confidence both inside and outside the classroom.",
    "Her passion lies in helping every child discover the joy of learning. Through personalised tutoring, evidence-based literacy strategies and engaging teaching approaches, she equips learners with the reading, writing, communication, critical thinking and life skills they need to thrive academically and beyond.",
    "Beyond working with learners, Foluso partners with parents and schools to create meaningful learning experiences that inspire confidence, curiosity and lifelong success. She also trains and mentors educators through workshops and professional development programmes, equipping them with practical strategies that transform teaching and improve learner outcomes.",
  ],
  mission:
    "To raise confident, capable learners by providing high-quality education, empowering educators, and supporting families every step of the way.",
};
