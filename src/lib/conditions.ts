// Condition landing pages (/conditions/[slug]).
//
// Each condition gets its own URL so Google has a dedicated page to rank for
// searches like "back pain relief rochester" or "sciatica chiropractor
// rochester ny". Search Console showed these searches landing at positions
// 20–80 because the only match was a card on /conditions.
//
// `slug` intentionally matches the old card anchor ids so existing links to
// /conditions#<id> (e.g. from blog posts) keep working.
//
// Clinical copy should be reviewed by Dr. Eckert before deploying.

export interface Condition {
  slug: string
  name: string
  /** Lowercase name for running text (defaults to name.toLowerCase()). */
  nameLower?: string
  /** Short blurb used on the /conditions index card. */
  summary: string
  /** <title> text (' | Oak & Olive' is appended automatically). Keep under ~47 chars. */
  metaTitle: string
  /** Meta description, ~150–160 characters. */
  metaDescription: string
  /** H1 on the condition page. */
  heading: string
  intro: string[]
  symptoms: string[]
  causes: string[]
  approach: string[]
  /** Service ids from /services (anchors). */
  services: string[]
  redFlags: string[]
  faqs: { question: string; answer: string }[]
  /** Blog post slugs to link as further reading. */
  relatedPosts: string[]
}

export const serviceLabels: Record<string, string> = {
  cmt: 'Chiropractic Adjustments (CMT)',
  'flexion-distraction': 'Flexion Distraction & Spinal Decompression',
  iastm: 'IASTM (Graston-style soft-tissue work)',
  shockwave: 'Shockwave Therapy',
  bfrt: 'Blood Flow Restriction Training (BFRT)',
  cupping: 'Cupping Therapy',
  'nerve-flossing': 'Nerve Flossing',
  nutrition: 'Nutrition',
  exercise: 'Exercise Programming',
}

const standardRedFlags = [
  'Loss of bladder or bowel control, or numbness in the groin or inner thighs',
  'Pain after a significant fall, collision, or other trauma',
  'Unexplained weight loss, fever, or a history of cancer alongside new pain',
  'Rapidly worsening weakness in an arm or leg',
]

export const conditions: Condition[] = [
  {
    slug: 'lower-back-pain',
    name: 'Lower Back Pain',
    summary:
      'One of the most common reasons patients seek chiropractic care. We identify the root cause — whether muscular, disc-related, or structural — and build a plan to get you moving pain-free.',
    metaTitle: 'Back Pain Relief Chiropractor in Rochester, NY',
    metaDescription:
      'Back pain relief in Rochester, NY on Lyell Ave. Adjustments, flexion distraction, soft-tissue work, and rehab to ease pain and keep it from coming back.',
    heading: 'Lower Back Pain Relief in Rochester, NY',
    intro: [
      'Most adults deal with lower back pain at some point, and for many people it keeps coming back. It might start with lifting, raking leaves, a long drive, or nothing obvious at all.',
      'At Oak & Olive Chiropractic, we start by finding out what is actually driving your pain — joint restriction, irritated muscles, a disc, or the way you move — and then build a plan that treats the cause, not just the symptom.',
    ],
    symptoms: [
      'Dull, aching pain across the low back or on one side',
      'Stiffness when getting out of bed or standing up from a chair',
      'Pain that worsens with sitting, bending, or lifting',
      'Muscle tightness or spasm',
      'Pain that spreads into the buttock or hip',
    ],
    causes: [
      'Lifting, twisting, or a sudden awkward movement',
      'Long hours sitting at a desk or in the car',
      'Joint restriction in the lumbar spine or pelvis',
      'Disc irritation or herniation',
      'Weak or poorly coordinated core and hip muscles',
    ],
    approach: [
      'Your first visit includes a detailed history and an orthopedic and neurological exam so we can rule out anything that needs a different kind of care and understand what is driving your pain.',
      'Treatment usually combines chiropractic adjustments to restore joint motion, flexion distraction for disc-related pain, soft-tissue work for tight and guarded muscles, and a short list of exercises you can do at home.',
      'As you improve, the focus shifts to strength and movement so the pain is less likely to return.',
    ],
    services: ['cmt', 'flexion-distraction', 'iastm', 'exercise'],
    redFlags: standardRedFlags,
    faqs: [
      {
        question: 'How many visits does lower back pain usually take?',
        answer:
          'It depends on how long you have had the pain and what is causing it. Many patients with recent back pain notice meaningful improvement within the first few visits. We will give you a clear plan and timeline after your exam.',
      },
      {
        question: 'Should I rest or stay active with back pain?',
        answer:
          'For most back pain, gentle movement is better than bed rest. We will show you which activities are safe to keep doing and which to modify while you recover.',
      },
      {
        question: 'Do I need an MRI before seeing a chiropractor?',
        answer:
          'Usually not. Most back pain does not need imaging. If your exam suggests imaging is warranted, we will tell you and help coordinate it.',
      },
    ],
    relatedPosts: [
      'spinal-decompression-flexion-distraction-rochester-ny',
      'low-back-pain-relief-rochester-ny',
      'low-back-pain-causes-red-flags-rochester-ny',
      'raking-leaves-back-pain-rochester',
      'snow-shoveling-back-pain-rochester-ny',
      'sciatica-symptoms-causes-non-surgical-relief',
    ],
  },
  {
    slug: 'neck-pain-stiffness',
    name: 'Neck Pain & Stiffness',
    summary:
      'Tension, poor posture, and injury can all create neck pain that radiates into the shoulders and arms. Targeted adjustments and soft-tissue work restore mobility and relieve discomfort.',
    metaTitle: 'Neck Pain Relief Chiropractor in Rochester, NY',
    metaDescription:
      'Neck pain relief in Rochester, NY. Adjustments, IASTM, cupping, and posture exercise for stiff necks from desk work, driving, or sports. Near Greece.',
    heading: 'Neck Pain & Stiffness Treatment in Rochester, NY',
    intro: [
      'Neck pain can make it hard to turn your head, sleep, drive, or focus at work. It often comes with tight shoulders, headaches, or pain that travels toward the shoulder blade or arm.',
      'We look at the joints of your neck and upper back, the surrounding muscles, and your daily posture and habits to find out why your neck is hurting and what will help it stay better.',
    ],
    symptoms: [
      'Stiffness or reduced ability to turn or tilt your head',
      'Aching between the shoulder blades or across the top of the shoulders',
      'Headaches that start at the base of the skull',
      'Pain that increases after screen time or driving',
      'Tingling or pain into the arm (which needs a careful exam)',
    ],
    causes: [
      'Prolonged sitting and screen use ("tech neck")',
      'Sleeping in an awkward position',
      'Whiplash or other injuries',
      'Joint restriction in the neck and upper back',
      'Muscle tension and stress',
    ],
    approach: [
      'After a thorough exam, treatment typically includes gentle chiropractic adjustments to the neck and upper back, soft-tissue work such as IASTM or cupping for tight muscles, and mobility exercises.',
      'We also look at your workstation, phone habits, and sleep setup, because small changes there often make the biggest long-term difference.',
    ],
    services: ['cmt', 'iastm', 'cupping', 'exercise'],
    redFlags: [
      'Neck pain after a car accident, fall, or blow to the head',
      'Severe headache unlike any you have had before',
      'Dizziness, trouble speaking, vision changes, or difficulty swallowing',
      'Progressive weakness or numbness in the arms or hands',
    ],
    faqs: [
      {
        question: 'Are neck adjustments safe?',
        answer:
          'For most people, neck adjustments are a safe and effective treatment when performed after a proper exam. If adjustments are not right for you, or you would simply prefer not to have them, we have gentle alternatives, including instrument-assisted adjusting and soft-tissue work.',
      },
      {
        question: 'Can my desk setup cause neck pain?',
        answer:
          'Yes. A low monitor, a laptop without a stand, or long stretches without moving can all load the neck. We will give you practical, specific changes to make.',
      },
    ],
    relatedPosts: [
      'neck-pain-relief-rochester-ny',
      'tech-neck-neck-pain-rochester-ny',
      'desk-job-spine-health-rochester',
    ],
  },
  {
    slug: 'sciatica-nerve-pain',
    name: 'Sciatica & Nerve Pain',
    summary:
      'Sciatic pain that shoots down the leg can be debilitating. We address the underlying nerve irritation with spinal decompression, adjustments, and nerve mobilization techniques.',
    metaTitle: 'Sciatica Treatment & Relief in Rochester, NY',
    metaDescription:
      'Non-surgical sciatica treatment in Rochester, NY. Flexion distraction, nerve flossing, and targeted rehab to calm leg pain, numbness, and tingling. Book online.',
    heading: 'Sciatica & Nerve Pain Treatment in Rochester, NY',
    intro: [
      'Sciatica is pain, numbness, or tingling that travels from the low back or buttock down the leg. It is a symptom rather than a diagnosis: something is irritating the nerve roots that form the sciatic nerve.',
      'Our job is to figure out what that something is — often a disc, sometimes joint or muscle tightness — and to calm the nerve down with conservative, non-surgical care.',
    ],
    symptoms: [
      'Pain that shoots from the buttock down the back or side of the leg',
      'Numbness, tingling, or "pins and needles" in the leg or foot',
      'Pain that is worse with sitting, coughing, or sneezing',
      'Leg weakness or a feeling that the leg gives out',
    ],
    causes: [
      'Disc herniation or bulging disc in the lower back',
      'Narrowing around the nerve roots (stenosis)',
      'Tightness or irritation in the deep hip muscles',
      'Joint dysfunction in the low back or pelvis',
    ],
    approach: [
      'We perform neurological testing — reflexes, strength, and sensation — to see which nerve is involved and how irritated it is.',
      'Care often includes flexion distraction to take pressure off the disc and nerve, nerve flossing to restore the nerve’s ability to glide, adjustments where appropriate, and a progressive home program.',
      'If your exam shows signs that need a medical or surgical opinion, we will refer you promptly.',
    ],
    services: ['flexion-distraction', 'nerve-flossing', 'cmt', 'exercise'],
    redFlags: standardRedFlags,
    faqs: [
      {
        question: 'Can a chiropractor help sciatica without surgery?',
        answer:
          'Many people with sciatica improve with conservative care such as decompression, specific exercise, and nerve mobilization. Surgery is typically reserved for severe or progressive nerve problems, and we will refer you if that is the case.',
      },
      {
        question: 'How long does sciatica take to improve?',
        answer:
          'It varies. Some cases settle in a few weeks, while others take longer. Tracking changes in leg symptoms helps us measure progress — pain moving out of the leg and back toward the spine is usually a good sign.',
      },
    ],
    relatedPosts: ['spinal-decompression-flexion-distraction-rochester-ny', 'sciatica-symptoms-causes-non-surgical-relief', 'low-back-pain-causes-red-flags-rochester-ny'],
  },
  {
    slug: 'headaches-migraines',
    name: 'Headaches & Migraines',
    summary:
      'Many headaches are linked to tension in the neck and upper back. Chiropractic care and soft-tissue work can help reduce how often they happen and how intense they are.',
    metaTitle: 'Headache & Migraine Chiropractor, Rochester NY',
    metaDescription:
      'Neck-related headache and migraine care in Rochester, NY. Adjustments, soft-tissue work, and posture changes to cut headache frequency. Oak & Olive, Lyell Ave.',
    heading: 'Headache & Migraine Care in Rochester, NY',
    intro: [
      'Headaches that start at the base of your skull, wrap around your head, or come with a stiff neck are often connected to the joints and muscles of the neck. These are called tension-type and cervicogenic (neck-related) headaches.',
      'Chiropractic care focuses on those neck-related drivers. For people who also have migraines, reducing neck tension and identifying triggers can be a helpful part of an overall plan alongside their medical provider.',
    ],
    symptoms: [
      'Headache that starts in the neck or base of the skull',
      'Band-like pressure around the head',
      'Headaches that follow long periods at a desk or driving',
      'Neck stiffness or tender points in the neck and shoulders',
    ],
    causes: [
      'Joint restriction in the upper neck',
      'Muscle tension in the neck, jaw, and shoulders',
      'Posture and screen habits',
      'Stress, poor sleep, and dehydration',
    ],
    approach: [
      'We start by confirming your headache pattern and screening for warning signs that need medical evaluation.',
      'Treatment may include gentle adjustments to the upper neck and back, soft-tissue work for the muscles at the base of the skull, and specific exercises to improve posture and neck endurance. Keeping a simple headache log helps us measure progress.',
    ],
    services: ['cmt', 'iastm', 'cupping', 'exercise'],
    redFlags: [
      'Sudden, severe "worst headache of your life"',
      'Headache with fever, stiff neck, confusion, or rash',
      'Headache after a head injury',
      'New headaches with vision loss, weakness, numbness, or trouble speaking',
    ],
    faqs: [
      {
        question: 'Can a chiropractor help migraines?',
        answer:
          'Chiropractic care is most helpful for headaches that come from the neck. Some people with migraines find that reducing neck tension helps, but migraines are a neurological condition and are best managed together with your medical provider.',
      },
      {
        question: 'How do I know if my headache is coming from my neck?',
        answer:
          'Clues include headaches that start at the base of the skull, get worse with certain neck positions, or come with neck stiffness. A hands-on exam helps confirm it.',
      },
    ],
    relatedPosts: ['neck-headaches-migraines-rochester-ny', 'tech-neck-neck-pain-rochester-ny'],
  },
  {
    slug: 'sports-athletic-injuries',
    name: 'Sports & Athletic Injuries',
    summary:
      'From weekend warriors to competitive athletes, we help you recover faster and perform better using a combination of manual therapy, rehab exercise, and soft-tissue treatment.',
    metaTitle: 'Sports Injury Chiropractor in Rochester, NY',
    metaDescription:
      'Sports injury treatment in Rochester, NY for runners, lifters, golfers, and youth athletes. Soft-tissue work, shockwave, BFRT, and return-to-sport rehab.',
    heading: 'Sports Injury Treatment in Rochester, NY',
    intro: [
      'Whether you lift, run, golf, play hockey, or chase your kids around the yard, an injury that keeps you from training is frustrating. Our goal is to get you back to your sport — and to understand why the injury happened so it is less likely to happen again.',
      'Dr. Eckert has a background in exercise science and uses an active, rehab-focused approach rather than passive treatment alone.',
    ],
    symptoms: [
      'Muscle strains and tendon pain (tendinopathy)',
      'Joint pain during or after training',
      'Loss of range of motion or power',
      'Nagging injuries that keep coming back',
    ],
    causes: [
      'Training load increasing too quickly',
      'Movement or mobility limitations',
      'Strength imbalances between sides or muscle groups',
      'Inadequate recovery',
    ],
    approach: [
      'We assess how you move in your sport, not just where it hurts.',
      'Treatment may combine IASTM and cupping for soft tissue, shockwave therapy for stubborn tendon problems, blood flow restriction training to build strength while the tissue heals, and a progressive return-to-sport plan.',
    ],
    services: ['iastm', 'shockwave', 'bfrt', 'cupping', 'exercise'],
    redFlags: [
      'A pop followed by immediate swelling or inability to bear weight',
      'Visible deformity of a joint or bone',
      'Head injury or concussion symptoms',
      'Numbness or weakness after an injury',
    ],
    faqs: [
      {
        question: 'Do I have to stop training while I recover?',
        answer:
          'Usually not completely. We will help you adjust your training so you can keep moving and stay fit while the injured area heals.',
      },
      {
        question: 'What is blood flow restriction training?',
        answer:
          'BFRT uses a specialized cuff to partially limit blood flow during light exercise, which allows strength gains with much lighter loads — useful when an injury will not tolerate heavy lifting.',
      },
    ],
    relatedPosts: [
      'blood-flow-restriction-training-rochester-ny',
      'iastm-graston-style-soft-tissue-work-rochester-ny',
      'shockwave-therapy-how-it-works-what-to-expect',
      'cupping-therapy-benefits-myths-rochester-ny',
    ],
  },
  {
    slug: 'auto-accident-whiplash',
    name: 'Auto Accident / Whiplash',
    summary:
      'Whiplash and other collision-related injuries need prompt, expert care. We document your injuries thoroughly and guide you through a full recovery.',
    metaTitle: 'Car Accident & Whiplash Care in Rochester, NY',
    metaDescription:
      'Car accident and whiplash chiropractor in Rochester, NY. Thorough exams, clear documentation, and no-fault claims accepted for neck and back injuries.',
    heading: 'Auto Accident & Whiplash Care in Rochester, NY',
    intro: [
      'Even a low-speed collision can strain the neck and back. Symptoms often show up hours or days later, which is why getting checked after an accident matters even if you feel fine at first.',
      'We provide a thorough evaluation, detailed documentation of your injuries, and a treatment plan to help you recover.',
    ],
    symptoms: [
      'Neck pain and stiffness',
      'Headaches',
      'Upper or lower back pain',
      'Shoulder or arm pain, numbness, or tingling',
      'Pain or stiffness that appears a day or two after the accident',
    ],
    causes: [
      'Rapid back-and-forth movement of the head and neck',
      'Seat belt and impact forces on the chest, shoulder, and low back',
      'Muscle and ligament strain',
    ],
    approach: [
      'Your first visit includes a full history of the accident and a detailed exam. If imaging or a medical evaluation is needed, we will refer you.',
      'Care typically starts gently and progresses: soft-tissue work and gentle adjustments early, then strengthening and mobility exercises as healing allows.',
    ],
    services: ['cmt', 'iastm', 'exercise'],
    redFlags: [
      'Severe neck pain, or any numbness or weakness, right after a crash — go to the ER',
      'Loss of consciousness, confusion, or worsening headache',
      'Chest or abdominal pain',
    ],
    faqs: [
      {
        question: 'Should I see a chiropractor after a car accident if I feel fine?',
        answer:
          'It is a good idea to get checked. Whiplash symptoms are often delayed, and an early exam creates a baseline record of your condition.',
      },
      {
        question: 'Do you work with no-fault insurance?',
        answer:
          'Please call our office at (585) 429-5100 and we will walk you through coverage for your specific situation.',
      },
    ],
    relatedPosts: ['auto-accident-chiropractor-rochester-ny'],
  },
  {
    slug: 'disc-herniation',
    name: 'Disc Herniation',
    summary:
      'Herniated or bulging discs can compress nerves and cause significant pain. Flexion distraction, spinal decompression, and targeted rehab can provide lasting relief without surgery.',
    metaTitle: 'Herniated Disc Treatment in Rochester, NY',
    metaDescription:
      'Non-surgical herniated and bulging disc treatment in Rochester, NY. Flexion distraction, spinal decompression, and rehab for back and leg pain. Book online.',
    heading: 'Herniated & Bulging Disc Treatment in Rochester, NY',
    intro: [
      'A herniated or bulging disc happens when the cushion between two vertebrae is injured and irritates nearby tissues or nerves. It can cause intense back pain, leg or arm pain, or both.',
      'The good news: most disc herniations improve with conservative care. Our approach focuses on taking pressure off the disc, calming the nerve, and rebuilding strength.',
    ],
    symptoms: [
      'Sharp or deep low back or neck pain',
      'Pain, numbness, or tingling into a leg or arm',
      'Pain that worsens with sitting, bending, coughing, or sneezing',
      'Muscle weakness in the leg or arm',
    ],
    causes: [
      'Repetitive bending and lifting',
      'A sudden heavy lift or twist',
      'Prolonged sitting',
      'Age-related disc changes',
    ],
    approach: [
      'We confirm the likely disc involvement with orthopedic and neurological testing and review any imaging you already have.',
      'Flexion distraction and spinal decompression gently open the space around the disc. We pair that with movement strategies to reduce flare-ups and a progressive strengthening plan.',
      'If you have progressive weakness or other signs that need a surgical opinion, we will refer you.',
    ],
    services: ['flexion-distraction', 'nerve-flossing', 'exercise', 'cmt'],
    redFlags: standardRedFlags,
    faqs: [
      {
        question: 'What is spinal decompression?',
        answer:
          'Spinal decompression and flexion distraction use a specialized table to gently stretch and move the spine, reducing pressure on the disc and nerve. It is comfortable and non-surgical.',
      },
      {
        question: 'Will my herniated disc heal on its own?',
        answer:
          'Many disc herniations shrink and become less painful over time. Treatment aims to reduce pain sooner, help you stay active, and lower the chance of recurrence.',
      },
    ],
    relatedPosts: ['spinal-decompression-flexion-distraction-rochester-ny', 'sciatica-symptoms-causes-non-surgical-relief', 'low-back-pain-causes-red-flags-rochester-ny'],
  },
  {
    slug: 'spinal-stenosis',
    name: 'Spinal Stenosis',
    summary:
      'Leg pain, heaviness, or numbness that builds when you walk or stand and eases when you sit is a hallmark of lumbar spinal stenosis. Gentle decompression-style care and targeted exercise can help you walk farther with less pain.',
    metaTitle: 'Spinal Stenosis Treatment in Rochester, NY',
    metaDescription:
      'Non-surgical spinal stenosis care in Rochester, NY. Flexion-distraction, gentle adjustments, nerve mobility, and walking-focused exercise to help you stay active.',
    heading: 'Spinal Stenosis Treatment in Rochester, NY',
    intro: [
      'Spinal stenosis means the spaces around the spinal cord or nerve roots have narrowed. In the low back, that often shows up as pain, heaviness, tingling, or weakness in the legs that builds with walking or standing and eases when you sit or lean forward on a shopping cart.',
      'Stenosis is common after age 50, and many people with it manage well without surgery. At Oak & Olive Chiropractic we focus on taking pressure off irritated nerves, keeping the spine and hips moving, and helping you walk farther.',
    ],
    symptoms: [
      'Leg pain, heaviness, or cramping that builds with walking or standing',
      'Relief when you sit down or bend forward',
      'Numbness or tingling in the buttocks, legs, or feet',
      'Low back stiffness, especially standing upright',
      'Walking shorter distances than you used to before needing a break',
    ],
    causes: [
      'Age-related changes in the discs and joints of the spine',
      'Bulging discs that narrow the canal',
      'Enlarged facet joints and thickened ligaments',
      'A vertebra that has slipped forward (spondylolisthesis)',
      'Previous injury or surgery in the low back',
    ],
    approach: [
      'Your first visit includes a detailed history and a neurological exam of strength, sensation, and reflexes. We do not take x-rays in our office; if you have had an MRI or other imaging, bring the report, and if you need imaging we will help arrange it.',
      'Care often centers on flexion-distraction, a gentle table-based technique that opens the spaces around the nerves, along with low-force adjustments where appropriate, nerve mobility exercises, and soft-tissue work for the hips and low back.',
      'Exercise matters just as much: flexion-based stretches, hip and core strength, and a graded walking or stationary bike plan help many people stand and walk longer between rests.',
    ],
    services: ['flexion-distraction', 'cmt', 'nerve-flossing', 'exercise'],
    redFlags: [
      ...standardRedFlags,
      'Foot drop, frequent tripping, or new trouble with balance',
      'Clumsy hands or trouble with buttons along with neck pain (possible cervical stenosis affecting the spinal cord)',
      'Leg pain with walking along with a cold, pale, or discolored foot (possible circulation problem)',
    ],
    faqs: [
      {
        question: 'Can a chiropractor help spinal stenosis?',
        answer:
          "Chiropractic care can't change the bony narrowing, but gentle techniques like flexion-distraction, mobility work, and exercise often reduce symptoms and improve walking tolerance. We will be honest if your exam suggests you need a surgical or medical opinion.",
      },
      {
        question: 'Will I need surgery for spinal stenosis?',
        answer:
          'Many people manage stenosis with non-surgical care. Surgery is usually considered when there is progressive weakness, loss of bladder or bowel control, or severe symptoms that have not improved with conservative care.',
      },
      {
        question: 'Why does sitting help my stenosis pain?',
        answer:
          'Sitting and bending forward open the spaces around the nerves, while standing upright and walking narrow them. That pattern is a big clue in the exam, and it shapes the exercises we choose for you.',
      },
    ],
    relatedPosts: [
      'spinal-decompression-flexion-distraction-rochester-ny',
      'sciatica-symptoms-causes-non-surgical-relief',
      'low-back-pain-causes-red-flags-rochester-ny',
      'snow-shoveling-back-pain-rochester-ny',
    ],
  },
  {
    slug: 'shoulder-pain',
    name: 'Shoulder Pain',
    summary:
      'Rotator cuff problems, impingement, and frozen shoulder respond well to hands-on care and the right exercise. We work to restore range of motion and strength so you can reach, lift, and sleep without pain.',
    metaTitle: 'Rotator Cuff & Shoulder Pain Care, Rochester NY',
    metaDescription:
      'Shoulder pain care in Rochester, NY for rotator cuff pain, impingement, and frozen shoulder. Soft-tissue work, shockwave, adjustments, and rehab on Lyell Ave.',
    heading: 'Shoulder Pain, Rotator Cuff & Frozen Shoulder Care in Rochester, NY',
    intro: [
      'Shoulder pain can make reaching overhead, sleeping on your side, lifting, or swinging a golf club difficult. Because the shoulder depends on the neck, upper back, and shoulder blade to move well, we evaluate all of them.',
      'The two shoulder problems we see most are rotator cuff pain (including impingement) and frozen shoulder. They can feel similar at first, but they behave differently and need different plans, so getting the diagnosis right matters.',
    ],
    symptoms: [
      'Pain reaching overhead or behind your back',
      'Pain lying on the affected side',
      'Weakness lifting or carrying',
      'Clicking, catching, or stiffness',
      'A shoulder that steadily loses motion in every direction (common with frozen shoulder)',
    ],
    causes: [
      'Rotator cuff irritation or tendinopathy',
      'Impingement from poor shoulder-blade mechanics',
      'Frozen shoulder (adhesive capsulitis), which is more common in people 40 to 60 and in people with diabetes or thyroid conditions',
      'Upper back stiffness and posture',
      'Overuse from lifting, throwing, or racquet and club sports',
    ],
    approach: [
      'After identifying the involved structures, treatment may include IASTM and cupping for the muscles, shockwave therapy for stubborn tendon problems, adjustments to the shoulder, upper back, and neck, and progressive rotator cuff and shoulder-blade strengthening.',
      'For rotator cuff pain and impingement, most rotator cuff pain, and many partial tears, improve with a well-designed strengthening program. We pair it with soft-tissue work and upper-back mobility so the shoulder has room to move. If your exam suggests a full-thickness tear, we will refer you for imaging and an orthopedic opinion.',
      'Frozen shoulder moves through painful, stiff, and thawing stages over many months. Care is matched to the stage: calming pain and keeping gentle motion early, then progressively restoring range of motion and strength as the shoulder allows. We coordinate with your physician if an injection or other medical care would help.',
    ],
    services: ['iastm', 'shockwave', 'cmt', 'cupping', 'exercise', 'bfrt'],
    redFlags: [
      'Inability to lift your arm after a fall or injury',
      'Shoulder pain with chest pain, shortness of breath, or sweating — call 911',
      'Visible deformity or severe swelling',
      'Fever with a hot, swollen shoulder',
    ],
    faqs: [
      {
        question: 'Can a chiropractor treat shoulder pain?',
        answer:
          'Yes. Chiropractors treat the shoulder joint itself as well as the neck and upper back, which often contribute to shoulder problems.',
      },
      {
        question: 'Do I need an MRI for rotator cuff pain?',
        answer:
          "Usually not to get started. Many rotator cuff problems are diagnosed with a hands-on exam and improve with conservative care. Imaging makes sense after a significant injury, when there is marked weakness, or when pain isn't improving, and we will help arrange it if needed.",
      },
      {
        question: 'How do I know if I have frozen shoulder or a rotator cuff problem?',
        answer:
          'With rotator cuff problems you can usually still move the arm fully if someone lifts it for you, even if it hurts. With frozen shoulder the joint itself is stiff, so motion is limited whether you move it or someone else does. Our exam tests both.',
      },
    ],
    relatedPosts: [
      'iastm-graston-style-soft-tissue-work-rochester-ny',
      'shockwave-therapy-how-it-works-what-to-expect',
      'cupping-therapy-benefits-myths-rochester-ny',
      'blood-flow-restriction-training-rochester-ny',
    ],
  },
  {
    slug: 'hip-pain',
    name: 'Hip Pain',
    summary:
      'Pain on the outside of the hip, in the groin, or deep in the buttock can come from the joint, the tendons around it, or the low back. We find the source and build a plan to get you walking, sleeping, and training comfortably.',
    metaTitle: 'Hip Pain Treatment & Relief in Rochester, NY',
    metaDescription:
      'Hip pain treatment in Rochester, NY for bursitis-type pain, gluteal tendon pain, hip arthritis, and tight hip flexors. Hands-on care and rehab on Lyell Ave.',
    heading: 'Hip Pain Treatment in Rochester, NY',
    intro: [
      "Hip pain can make it hard to sleep on your side, climb stairs, get out of the car, or keep up with walks and workouts. Where it hurts matters: pain on the outside of the hip, in the front of the groin, and deep in the buttock usually point to different causes.",
      "Hip pain is also easy to confuse with problems from the low back and sacroiliac joint, and sciatica often shows up as \"hip pain.\" At Oak & Olive Chiropractic we examine the hip, pelvis, and lower back together so treatment goes after the real source.",
    ],
    symptoms: [
      'Pain on the outside of the hip, especially lying on that side',
      'Groin or front-of-hip pain with walking, squatting, or putting on socks',
      'Stiffness after sitting or first thing in the morning',
      'Pinching at the front of the hip when you bend deeply',
      'Deep buttock pain that may travel toward the thigh',
    ],
    causes: [
      'Gluteal tendon irritation (often called hip bursitis)',
      'Hip osteoarthritis',
      'Tight or strained hip flexors from sitting or sport',
      'Weak hip and core muscles that overload the joint',
      'Referred pain from the low back or sacroiliac joint',
    ],
    approach: [
      'Your exam includes testing the hip joint, the muscles and tendons around it, and the low back, so we can tell a true hip problem from pain that is coming from your spine.',
      'Treatment may include hip and pelvic adjustments or mobilization, soft-tissue work for the glutes, hip flexors, and IT band area, shockwave therapy for stubborn gluteal tendon pain, and a progressive strengthening plan. Blood flow restriction training helps build strength when the hip will not tolerate heavy loads yet.',
      'We also look at the habits that keep the hip irritated, such as how you sit, sleep, and stand, and adjust them so progress lasts.',
    ],
    services: ['cmt', 'iastm', 'shockwave', 'bfrt', 'exercise'],
    redFlags: [
      'Inability to bear weight after a fall, especially in older adults (possible fracture)',
      'Hip or groin pain with fever, chills, or a hot, swollen joint',
      'Calf pain and swelling (possible blood clot)',
      'Deep hip pain that keeps getting worse, especially with long-term steroid use',
    ],
    faqs: [
      {
        question: 'Is my hip pain actually coming from my back?',
        answer:
          'Sometimes. Low back and sacroiliac joint problems often refer pain into the buttock and hip, and sciatica can feel like hip pain. Pain that travels below the knee or comes with numbness or tingling points more toward the back. Our exam tests both areas so we can tell you which one is driving your symptoms.',
      },
      {
        question: 'Why does the outside of my hip hurt when I lie on it?',
        answer:
          'This is a classic sign of gluteal tendon irritation, which is often labeled hip bursitis. It usually responds well to soft-tissue work, gradual strengthening of the hip muscles, and simple changes to how you sleep and sit. Shockwave therapy can help when it has lingered for months.',
      },
      {
        question: 'Can chiropractic care help hip arthritis?',
        answer:
          "It can't reverse arthritis, but improving hip mobility and strength and adjusting how you load the joint often eases pain and helps you stay active. See our page on arthritis and joint pain for more.",
      },
    ],
    relatedPosts: [
      'sciatica-symptoms-causes-non-surgical-relief',
      'blood-flow-restriction-training-rochester-ny',
      'shockwave-therapy-chronic-pain-rochester',
      'low-back-pain-relief-rochester-ny',
    ],
  },
  {
    slug: 'knee-pain',
    name: 'Knee Pain',
    summary:
      'Knee pain with stairs, squats, running, or after sitting often comes from how the hip, knee, and foot work together. We treat the painful area and the mechanics behind it so you can move with confidence.',
    metaTitle: 'Knee Pain Relief Chiropractor, Rochester NY',
    metaDescription:
      "Knee pain relief in Rochester, NY for runner's knee, patellar tendon pain, IT band pain, and knee arthritis. Soft-tissue work, shockwave, BFRT, and strength rehab.",
    heading: 'Knee Pain Relief in Rochester, NY',
    intro: [
      "Knee pain can turn stairs, squats, kneeling, and long walks into something you plan around. Many cases don't start with a single injury. They build up from training changes, long days on your feet, or the way the hip and foot control the knee.",
      "At Oak & Olive Chiropractic we examine the knee itself and the hip, ankle, and foot above and below it, then build a plan to calm the pain and strengthen the knee so it holds up to the things you want to do.",
    ],
    symptoms: [
      'Pain around or behind the kneecap with stairs, squats, or after sitting',
      "Pain just below the kneecap with jumping or running (jumper's knee)",
      'Pain on the outside of the knee during runs or rides',
      'Stiffness and achiness after rest, typical of knee arthritis',
      'Swelling or a feeling of tightness after activity',
    ],
    causes: [
      "Patellofemoral pain (runner's knee)",
      'Patellar tendon irritation from jumping, running, or lifting',
      'IT band irritation on the outside of the knee',
      'Knee osteoarthritis',
      'Weak hip and thigh muscles, foot mechanics, or a sudden jump in training',
    ],
    approach: [
      'Your exam checks the knee joint, kneecap tracking, the tendons, and how your hip and foot move when you squat, step, and balance. If the exam suggests a ligament or meniscus injury that needs imaging or an orthopedic opinion, we will tell you and help you get it.',
      'Treatment may include soft-tissue work for the quads, IT band, and calves, joint mobilization of the knee, hip, and ankle, shockwave therapy for stubborn tendon pain, and a progressive strengthening program. Blood flow restriction training builds quad strength without heavy loads on a painful knee.',
      'For runners and lifters, we also adjust training volume and technique so you can keep training while the knee recovers.',
    ],
    services: ['iastm', 'shockwave', 'bfrt', 'cmt', 'exercise'],
    redFlags: [
      'Inability to bear weight after a fall or twist',
      'A pop with rapid swelling, or the knee giving way (possible ligament injury)',
      'A knee that locks and will not straighten',
      'A hot, red, swollen knee, especially with fever',
      'Calf pain and swelling (possible blood clot)',
    ],
    faqs: [
      {
        question: 'Why does my knee hurt going up and down stairs?',
        answer:
          "Stair pain usually points to the joint behind the kneecap (patellofemoral pain) or the patellar tendon. Both are very common, and both usually improve with the right strengthening plan, especially for the quads and hips, along with short-term changes to how much stair and squat loading you do.",
      },
      {
        question: 'Can a chiropractor help knee pain?',
        answer:
          'Yes. Chiropractors treat extremity joints as well as the spine. For knee pain, care focuses on soft-tissue work, joint mobility, and progressive strengthening, plus the hip and foot mechanics that affect the knee.',
      },
      {
        question: 'Should I see an orthopedist instead?',
        answer:
          'If you had a significant injury with rapid swelling, the knee locks or gives way, or you cannot bear weight, an orthopedic evaluation and imaging may come first. Most overuse knee pain can start with conservative care, and we will refer you if your exam calls for it.',
      },
    ],
    relatedPosts: [
      'blood-flow-restriction-training-rochester-ny',
      'shockwave-therapy-how-it-works-what-to-expect',
      'shockwave-therapy-chronic-pain-rochester',
      'iastm-graston-style-soft-tissue-work-rochester-ny',
    ],
  },
  {
    slug: 'plantar-fasciitis',
    name: 'Plantar Fasciitis',
    summary:
      'Heel and arch pain from plantar fasciitis can sideline even the most active patients. Shockwave therapy, IASTM, and corrective exercise help get you back on your feet.',
    metaTitle: 'Plantar Fasciitis & Heel Pain Care, Rochester NY',
    metaDescription:
      'Plantar fasciitis and heel pain treatment in Rochester, NY. Shockwave therapy, IASTM, and targeted foot and calf exercise for stubborn heel pain. Book online.',
    heading: 'Plantar Fasciitis & Heel Pain Treatment in Rochester, NY',
    intro: [
      'Plantar fasciitis causes sharp heel or arch pain, often worst with the first steps in the morning or after sitting. It is common in runners, people who stand all day, and anyone who has recently increased walking or activity.',
      'Shockwave therapy is one of the better-studied options for heel pain that has not improved with stretching and rest, and we combine it with hands-on care and a targeted exercise plan.',
    ],
    symptoms: [
      'Sharp pain at the bottom of the heel',
      'Pain with the first steps in the morning',
      'Pain after long periods of standing or walking',
      'Tight calves or arch',
    ],
    causes: [
      'Sudden increases in walking, running, or standing',
      'Tight calf muscles and limited ankle motion',
      'Unsupportive footwear',
      'Foot mechanics',
    ],
    approach: [
      'Care may include shockwave therapy, IASTM for the calf and arch, ankle and foot adjustments, and a progressive calf and foot strengthening program. We also review footwear and activity load.',
    ],
    services: ['shockwave', 'iastm', 'exercise'],
    redFlags: [
      'Heel pain after a fall or jump',
      'Numbness or burning in the foot',
      'Significant swelling or redness',
    ],
    faqs: [
      {
        question: 'How many shockwave sessions does plantar fasciitis need?',
        answer:
          'A typical course is several sessions spaced about a week apart, but your plan depends on how long you have had symptoms and how you respond.',
      },
    ],
    relatedPosts: ['shockwave-therapy-how-it-works-what-to-expect', 'shockwave-therapy-chronic-pain-rochester'],
  },
  {
    slug: 'arthritis-joint-pain',
    name: 'Arthritis & Joint Pain',
    nameLower: 'arthritis and joint pain',
    summary:
      'Osteoarthritis in the knees, hips, hands, or spine does not have to mean giving up the things you enjoy. Gentle joint care, strength work, and smart activity changes can ease stiffness and keep you moving.',
    metaTitle: 'Arthritis & Joint Pain Relief in Rochester, NY',
    metaDescription:
      'Arthritis pain relief in Rochester, NY. Gentle joint mobilization, flexion-distraction, BFRT, and strength work to ease stiff knees, hips, and backs and stay active.',
    heading: 'Arthritis & Joint Pain Relief in Rochester, NY',
    intro: [
      'Osteoarthritis is the most common form of arthritis. It changes the cartilage and bone in a joint over time, and it most often affects the knees, hips, hands, and spine. Many people notice it most on cold, damp Rochester mornings.',
      "Arthritis on an x-ray or MRI doesn't always match how much a joint hurts. Strength, mobility, body weight, and how you load the joint all play a big part, and those are things we can work on together.",
    ],
    symptoms: [
      'Stiffness in the morning or after sitting that loosens up as you move',
      'Joint pain that builds with activity and eases with rest',
      'Grinding, creaking, or a gritty feeling in the joint',
      'Reduced range of motion, such as trouble kneeling or turning your neck',
      'Mild swelling after a busy day',
    ],
    causes: [
      'Age-related changes in cartilage and bone',
      'A previous joint injury, such as a ligament or meniscus injury',
      'Weak muscles around the joint',
      'Extra body weight increasing load on the knees and hips',
      'Family history and years of repetitive heavy work',
    ],
    approach: [
      'We start with a thorough exam to see which joints are involved and how they move, and to screen for signs of inflammatory arthritis (such as rheumatoid arthritis) that need a physician or rheumatologist.',
      'Care is gentle and matched to the joint: mobilization and low-force adjustments, flexion-distraction for arthritic low backs, and soft-tissue work for the muscles that tighten around a stiff joint.',
      'Exercise is a first-line treatment for osteoarthritis in major clinical guidelines, so strength and mobility work is a core part of every plan. Blood flow restriction training builds muscle with light loads, and nutrition guidance can help when weight is adding stress to the knees and hips.',
    ],
    services: ['cmt', 'flexion-distraction', 'bfrt', 'exercise', 'nutrition'],
    redFlags: [
      'A hot, red, swollen joint, especially with fever (possible infection or gout)',
      'Swelling in several joints with morning stiffness that lasts more than an hour (possible inflammatory arthritis)',
      'Inability to bear weight after a fall',
      'Unexplained weight loss or fatigue along with joint pain',
    ],
    faqs: [
      {
        question: 'Can a chiropractor help arthritis?',
        answer:
          "Chiropractic care can't reverse arthritis, but improving mobility and strength and changing how you load the joint often reduces pain and helps you stay active. We work alongside your physician, not in place of them.",
      },
      {
        question: 'Is it safe to adjust a spine with arthritis?',
        answer:
          'For most people, yes, when techniques are chosen carefully. We use gentle, low-force methods such as mobilization and flexion-distraction for arthritic joints, and we screen for conditions like severe osteoporosis that change what we do.',
      },
      {
        question: 'Why does my arthritis feel worse in the cold?',
        answer:
          "Many people with arthritis notice more stiffness in cold, damp weather, although research on the exact cause is mixed. Staying active indoors, warming up before shoveling or yard work, and keeping up your strength routine through the winter all help.",
      },
    ],
    relatedPosts: [
      'blood-flow-restriction-training-rochester-ny',
      'spinal-decompression-flexion-distraction-rochester-ny',
      'chiropractic-nutrition-coaching-rochester-ny',
      'snow-shoveling-back-pain-rochester-ny',
    ],
  },
  {
    slug: 'tmj-jaw-pain',
    name: 'TMJ & Jaw Pain',
    nameLower: 'TMJ and jaw pain',
    summary:
      'Jaw pain, clicking, clenching, and headaches at the temples often involve the jaw joint and the neck together. We treat both, and coordinate with your dentist when a night guard or dental care is part of the answer.',
    metaTitle: 'TMJ & Jaw Pain Treatment in Rochester, NY',
    metaDescription:
      'TMJ and jaw pain treatment in Rochester, NY. Gentle jaw and neck care, soft-tissue work, and exercises for clicking, clenching, and jaw-related headaches.',
    heading: 'TMJ & Jaw Pain Treatment in Rochester, NY',
    intro: [
      'The temporomandibular joint (TMJ) connects your jaw to your skull, just in front of each ear. When the joint or the chewing muscles around it are irritated, you can feel it when you eat, talk, yawn, or wake up after a night of clenching.',
      'Jaw pain rarely travels alone. Neck tension, forward head posture, stress, and grinding all feed into it, so at Oak & Olive Chiropractic we look at the jaw, the neck, and your daily habits together.',
    ],
    symptoms: [
      'Pain in the jaw, in front of the ear, or at the temples',
      'Clicking, popping, or grinding when you open or close your mouth',
      'Trouble opening wide or a jaw that feels stuck',
      'Sore or tired jaw muscles, especially in the morning',
      'Headaches, ear fullness, or neck pain that comes with the jaw pain',
    ],
    causes: [
      'Clenching or grinding, often during sleep or stress',
      'Tight chewing muscles and neck muscles',
      'Forward head posture from screens and desk work',
      'Injury to the jaw or whiplash',
      'Changes in the disc or cartilage of the jaw joint',
    ],
    approach: [
      'Your exam looks at how your jaw opens and tracks, the chewing muscles, the joint itself, and the upper neck, which shares nerves and muscles with the jaw.',
      'Treatment may include gentle mobilization of the jaw joint, soft-tissue work for the jaw, temple, and neck muscles, adjustments for the upper neck and upper back, and simple exercises to improve jaw control and posture.',
      'We also go over habits that keep the jaw irritated, like clenching during the day, chewing gum, and sleeping position. If grinding or your bite is part of the problem, we will coordinate with your dentist.',
    ],
    services: ['cmt', 'iastm', 'exercise'],
    redFlags: [
      'Jaw pain with chest pain, shortness of breath, or pain that comes on with exertion — call 911',
      'A jaw that is locked open or closed and will not move',
      'Swelling, fever, or a tooth infection',
      'Jaw pain after a blow to the face (possible fracture)',
      'New numbness in the face or an unexplained lump',
    ],
    faqs: [
      {
        question: 'Can a chiropractor help TMJ?',
        answer:
          'Yes. Gentle jaw mobilization, soft-tissue work for the chewing and neck muscles, and targeted exercises can reduce jaw pain and clicking for many people. Care is gentle and never forceful at the jaw.',
      },
      {
        question: 'Is my TMJ connected to my headaches?',
        answer:
          'It can be. Tight jaw and temple muscles and an irritated upper neck often contribute to headaches at the temples or the base of the skull. Treating the jaw and neck together often helps both.',
      },
      {
        question: 'Should I see my dentist or a chiropractor for jaw pain?',
        answer:
          'Often both. Dentists handle the teeth, bite, and night guards, while we focus on the joint, the muscles, and the neck. If we suspect a dental cause, we will tell you.',
      },
    ],
    relatedPosts: [
      'neck-headaches-migraines-rochester-ny',
      'tech-neck-neck-pain-rochester-ny',
      'neck-pain-relief-rochester-ny',
      'iastm-graston-style-soft-tissue-work-rochester-ny',
    ],
  },
  {
    slug: 'vertigo-dizziness',
    name: 'Vertigo & Dizziness',
    nameLower: 'vertigo and dizziness',
    summary:
      'Spinning when you roll over in bed, or dizziness that comes with a stiff neck, often has a mechanical cause that can be treated. We screen carefully for anything that needs medical care first.',
    metaTitle: 'Vertigo & Dizziness Chiropractor, Rochester NY',
    metaDescription:
      'Vertigo and dizziness care in Rochester, NY. Careful screening, repositioning maneuvers for BPPV, and neck-focused care for dizziness linked to neck pain.',
    heading: 'Vertigo & Dizziness Treatment in Rochester, NY',
    intro: [
      'Vertigo is the feeling that you or the room is spinning. Dizziness is a broader term that can include lightheadedness or feeling off balance. Both can make it hard to drive, work, or even get out of bed.',
      "Two common causes respond well to conservative care: benign paroxysmal positional vertigo (BPPV), an inner-ear problem triggered by head position, and dizziness linked to neck pain and stiffness (cervicogenic dizziness). Because dizziness can also signal problems that need a doctor, careful screening always comes first.",
    ],
    symptoms: [
      'Brief spinning when you roll over in bed, lie down, or look up',
      'Unsteadiness or feeling off balance',
      'Dizziness that comes with neck pain or stiffness',
      'Nausea during episodes',
      'Headache at the base of the skull along with dizziness',
    ],
    causes: [
      'BPPV, when tiny crystals in the inner ear shift out of place',
      'Neck joint and muscle problems that disturb balance signals (cervicogenic dizziness)',
      'Whiplash or other neck injuries',
      'Inner ear inflammation or infection',
      'Other medical causes such as blood pressure changes, medications, or neurological conditions, which we screen for and refer',
    ],
    approach: [
      'Your first visit includes a detailed history, a neurological screen, and positional testing to look for BPPV. If anything suggests a cause outside our scope, we refer you to your physician or an appropriate specialist before starting care.',
      'If testing points to BPPV, care may include canalith repositioning maneuvers, such as the Epley maneuver, which guide the displaced crystals back where they belong. Many people feel better within a few visits.',
      'For dizziness linked to the neck, care may include gentle mobilization and adjustments, soft-tissue work for the upper neck, and balance and eye-head coordination exercises to retrain your system.',
    ],
    services: ['cmt', 'iastm', 'exercise'],
    redFlags: [
      'Sudden dizziness with slurred speech, facial drooping, double vision, weakness, numbness, or trouble walking — call 911',
      'A sudden, severe headache or neck pain unlike anything you have had before',
      'Dizziness after a head injury',
      'Sudden hearing loss in one ear',
      'Fainting, chest pain, or a racing or irregular heartbeat',
    ],
    faqs: [
      {
        question: 'Can a chiropractor help vertigo?',
        answer:
          'For some causes, yes. BPPV often responds quickly to repositioning maneuvers, and dizziness linked to neck problems often improves with neck care and balance exercises. Other causes need a physician, so screening comes first.',
      },
      {
        question: 'How do I know if my dizziness is coming from my neck?',
        answer:
          'Clues include dizziness that started with or after neck pain or a whiplash injury, gets worse with neck stiffness or certain neck positions, and comes with headaches at the base of the skull. A careful exam is still needed to rule out other causes.',
      },
      {
        question: 'Is it safe to have my neck adjusted if I am dizzy?',
        answer:
          'We screen carefully before any neck treatment, and many dizzy patients are treated with gentle mobilization and soft-tissue work rather than quick adjustments. If anything in your history or exam raises concern, we refer you for medical evaluation first.',
      },
    ],
    relatedPosts: [
      'neck-headaches-migraines-rochester-ny',
      'tech-neck-neck-pain-rochester-ny',
      'auto-accident-chiropractor-rochester-ny',
      'neck-pain-relief-rochester-ny',
    ],
  },
  {
    slug: 'prenatal-pregnancy-back-pain',
    name: 'Prenatal & Pregnancy Back Pain',
    nameLower: 'pregnancy back and pelvic pain',
    summary:
      'Low back, pelvic, hip, and sciatic pain are common as your body changes during pregnancy. Gentle chiropractic care adapted for each trimester can help you stay comfortable and active.',
    metaTitle: 'Prenatal Chiropractic Care in Rochester, NY',
    metaDescription:
      'Prenatal chiropractic care in Rochester, NY for pregnancy back pain, pelvic and SI joint pain, and sciatica. Gentle, pregnancy-safe positioning and exercise.',
    heading: 'Prenatal Chiropractic & Pregnancy Back Pain Care in Rochester, NY',
    intro: [
      "Back and pelvic pain affect a large share of pregnant women, especially in the second and third trimesters. As your baby grows, your center of gravity shifts, your posture changes, and the hormone relaxin loosens the ligaments around the pelvis.",
      'At Oak & Olive Chiropractic we adapt every part of care for pregnancy, from positioning to technique, and we are happy to coordinate with your OB or midwife.',
    ],
    symptoms: [
      'Low back pain that builds through the day',
      'Pain at the back of the pelvis (SI joint) or over the pubic bone',
      'Pain rolling over in bed, climbing stairs, or getting out of the car',
      'Sciatica-type pain into the buttock or leg',
      'Upper back and neck tension, especially later in pregnancy and after delivery',
    ],
    causes: [
      'Weight gain and a forward shift in your center of gravity',
      'Looser ligaments around the pelvis from pregnancy hormones',
      'Changes in posture and how you walk',
      'Weaker or stretched abdominal and hip muscles',
      'Less sleep and more time in awkward positions',
    ],
    approach: [
      'Care starts with a history and exam that cover your pregnancy, your symptoms, and any guidance from your OB or midwife. We do not take x-rays in our office.',
      'Treatment uses pregnancy-friendly positioning, such as side-lying and supportive pillows, so there is no pressure on your belly. Gentle, low-force adjustments for the pelvis and low back, soft-tissue work for the hips and glutes, and simple exercises for hip and core support make up most plans.',
      'We also share tips on sleep positions, lifting, and staying active, and we continue care after delivery to help with the postpartum back, pelvis, and posture changes that come with feeding and carrying a newborn.',
    ],
    services: ['cmt', 'iastm', 'exercise'],
    redFlags: [
      'Vaginal bleeding or leaking fluid',
      'Regular, painful contractions before 37 weeks, or back pain that comes and goes in waves',
      'Severe headache, vision changes, or sudden swelling of the face or hands',
      'Fever, painful urination, or pain in the side or mid-back (possible kidney infection)',
      'Less movement from your baby than usual',
      'Calf pain and swelling (possible blood clot)',
    ],
    faqs: [
      {
        question: 'Is chiropractic care safe during pregnancy?',
        answer:
          'For most low-risk pregnancies, gentle chiropractic care with pregnancy-adapted positioning is considered safe. Let your OB or midwife know you are seeing us, and tell us about any complications so we can plan care that fits.',
      },
      {
        question: 'Can a chiropractor help sciatica during pregnancy?',
        answer:
          'Often, yes. Much of the "sciatica" in pregnancy comes from the pelvis, SI joints, and tight hip muscles. Gentle pelvic adjustments, soft-tissue work, and positioning changes help many patients.',
      },
      {
        question: 'When during pregnancy can I start chiropractic care?',
        answer:
          'You can start in any trimester, and many patients continue after delivery. We adjust techniques and positioning as your pregnancy progresses.',
      },
    ],
    relatedPosts: [
      'sciatica-symptoms-causes-non-surgical-relief',
      'low-back-pain-relief-rochester-ny',
      'chiropractic-adjustment-rochester-ny',
      'signs-you-should-see-a-chiropractor-rochester',
    ],
  },
]

export function conditionNameLower(c: Condition): string {
  return c.nameLower ?? c.name.toLowerCase()
}

export function getCondition(slug: string): Condition | undefined {
  return conditions.find((c) => c.slug === slug)
}
