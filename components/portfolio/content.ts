// All portfolio content lives here. Edit text, swap media, reorder or delete
// projects in this file and the pages update. Nothing unreleased goes in here.
//
// Every project is one page at /portfolio/<slug>. The first project in
// `projects` is also what /portfolio itself shows.
//
// Writing rule for every project: someone who has never heard of it, and does
// not work in the field, should understand what it is from the first sentence
// (`lede`), know what to look at from the caption under each image or clip,
// and never have to look up a term (define jargon in place, in brackets).

export type Media = {
  type: "video" | "image";
  src: string; // path under /public
  alt: string;
  poster?: string; // still frame shown before a video loads
  width?: number; // images need their pixel size so they keep their proportions
  height?: number;
};

export type Figure = {
  media: Media;
  caption: string; // say what to look at, not just what it is
  span?: boolean; // show across the full width in the extra-figures grid
};

export type Project = {
  slug: string;
  name: string;
  desc: string; // a few plain words, shown under the name in the sidebar
  kind: string; // small label above the title: where and when
  lede: string; // one plain sentence: what is this?
  hero?: Figure; // omitted when the page is a `gallery`
  tags?: string[]; // short chips shown at a glance
  rows: { label: string; text: string; figure?: Figure }[]; // a figure shows right under its row
  gallery?: Figure[][]; // rows of pictures that share one height; replaces hero, tags and rows
  more?: Figure[]; // extra images or clips, shown below the rows
  radiance?: { caption: string }; // shows the live Radiance sketch after `more`
  garden?: { caption: string }; // shows the live Garden sketch, above Radiance
  // splits the page into titled sections, linked from the sidebar under the project.
  // `rows` are indexes into `gallery`; `generative` shows the Garden and Radiance sketches.
  sections?: { id: string; label: string; rows?: number[]; generative?: boolean }[];
  links?: { label: string; href: string }[];
};

export const groups: { label: string; slugs: string[] }[] = [
  { label: "At Infinity Ward", slugs: ["quadrupeds", "vehicles", "battle-chatter", "foot-phase"] },
  { label: "Prototypes", slugs: ["card-companion", "dancing-leg", "faces-in-the-mountains"] },
  { label: "Research", slugs: ["steerable-images", "lyric-rnns"] },
  { label: "Art", slugs: ["art"] },
];

// Order here is the order of the "Next" button.
export const projects: Project[] = [
  {
    slug: "quadrupeds",
    tags: ["C++", "Behavior trees", "Animation state machines"],
    name: "Quadrupeds",
    desc: "Four-legged characters, Call of Duty",
    kind: "Call of Duty: Modern Warfare 4 / Campaign and DMZ / 2026",
    lede: "I was the sole engineer on the dogs in Call of Duty: Modern Warfare 4: I programmed how the companion dog, the attack dogs and the robot dogs think, move and fight.",
    hero: {
      media: {
        type: "video",
        src: "/portfolio/rex-dmz.mp4",
        poster: "/portfolio/rex-dmz-poster.jpg",
        alt: "Rex the dog runs ahead of the player through a forest, across a river, to a crashed aircraft",
      },
      caption: "In this clip: Rex runs ahead, then waits when the player falls behind.",
    },
    rows: [
      {
        label: "The three dogs",
        text: "I wrote the behavior for all three: Rex, the companion who runs with you in the opening of DMZ (adapted from our attack dog), the campaign attack dogs, and the robot dogs. Each had its own designer and wanted something different, so I worked with each of them and built the code as a base that any four-legged character in a future game can reuse.",
      },
      {
        label: "Where you meet them",
        text: "You can meet them in four places. In Hired Gun, German Shepherds guard an early area and can be sneaked past. In Defection, attack dogs hunt you while you plant explosives at the North Korean airbase. In Escape, two guard the garage near the end. And in DMZ, Rex is with you from the first mission while robot dogs charge at players.",
      },
      {
        label: "One system, three dogs",
        text: "Rex, the robot dogs and the bio dog (our base attack dog) each have their own behavior tree, the logic that decides what to do next, and their own animations, but all of them share one animation state machine that switches between movements. I built the attacks so they could differ: robot dogs fire tasers and explode, the campaign attack dogs perform synced takedowns, and there is also a regular attack that isn't synced. I kept it all readable so every designer could tune their own dog without me.",
      },
      {
        label: "The hard part: melee",
        text: "A dog's bite had to start close enough to feel fair, connect wherever the player moved, and still miss if the player dodged. My first version charged into a melee state with an animation that plays once, but the distance to cover is different every time. I realized it needed a looping animation to fill the gap, and then reworked the system so every attack style could use it.",
      },
      {
        label: "Reuse over rewrite",
        text: "Much of our existing character behavior code was written for soldiers, and some of it caused bugs on dogs. Rather than rewrite it, I tracked down each case and fixed it so the dogs could share the code soldiers already use.",
      },
      {
        label: "Why it matters",
        text: "Rex appears in the first DMZ mission, so a player's attachment to him is part of how the game opens. Small details do that work, like a dog who notices when you fall behind and waits. Getting someone to care about something that isn't alive is powerful, and I think the people who build it should be deliberate about how they use it.",
      },
      {
        label: "Built with",
        text: "C++ (the game engine's language), behavior trees, and animation state machines.",
      },
    ],
    more: [
      {
        media: {
          type: "video",
          src: "/portfolio/dogs-hired-gun.mp4",
          poster: "/portfolio/dogs-hired-gun-poster.jpg",
          alt: "An attack dog lunges at the player, is knocked away, gets back up and comes again, in the campaign mission Hired Gun",
        },
        caption:
          "Attack dogs (campaign mission Hired Gun): they patrol, investigate, pursue and attack. When one lunges, the player can fight it off with a well-timed button press, and the dog backs off to give them a moment before coming again.",
      },
      {
        media: {
          type: "video",
          src: "/portfolio/k9-robots-dmz.mp4",
          poster: "/portfolio/k9-robots-dmz-poster.jpg",
          alt: "K9 robot dogs charge across a shopping mall atrium toward the player, and one detonates",
        },
        caption:
          "K9 robots (DMZ): explosive robot dogs built on the same code as the attack dogs, retuned to move like machines, more direct, with no hesitation and no backing off.",
      },
    ],
  },
  {
    slug: "vehicles",
    tags: ["C++", "GSC scripting"],
    name: "Soldiers and vehicles",
    desc: "Soldiers in vehicles, Call of Duty",
    kind: "Call of Duty: Modern Warfare 4 / Campaign and DMZ / 2026",
    lede: "I own the code that lets enemy soldiers drive, ride in and shoot from more than 20 vehicles in Call of Duty: Modern Warfare 4, and I rewrote its core in C++.",
    hero: {
      media: {
        type: "video",
        src: "/portfolio/vehicles-dmz.mp4",
        poster: "/portfolio/vehicles-dmz-poster.jpg",
        alt: "An enemy vehicle pulls up on a road and soldiers jump out and spread into cover",
      },
      caption: "In this clip: a vehicle pulls up, and the soldiers jump out and spread into cover.",
    },
    rows: [
      {
        label: "What I built",
        text: "Enemy soldiers drive trucks, ride in them, shoot from them and fly helicopters, and one system decides all of it. I rewrote its core in C++ so it runs faster and is easier to extend. Designers still work in the game's scripting language (GSC), so I built the tools that let them keep doing that. On top of that I rebuilt how soldiers choose a seat to shoot from and how they get out, made their aim hold steady against moving targets, and let them jump out before the vehicle has stopped.",
      },
      {
        label: "Scale",
        text: "It has to work for more than 20 vehicles, each built and animated differently. You meet it all over the game, in the convoys and patrols of DMZ and in many campaign missions, including one that opens with a firefight in traffic.",
      },
      {
        label: "Making gunners feel alive",
        text: "One problem I took on: in Entrenched, the mission with the trenches, you can see enemy gunners up close, and they used to be a still body with a cannon sticking out, which felt uncanny and was hard to read. I built a feature that animates the barrel procedurally and plays specific reactions on the gunner's body, so the gun and the gunner move together. It improved the view from both third and first person, and it took riggers, designers and animators working together to get the animations right.",
      },
      {
        label: "The hands problem",
        text: "A smaller bug, but a visible one: when a turret swung back and forth, the gunner's hands slid off it and left a gap. I fixed it with inverse kinematics, a technique that makes a hand reach a target, so the hands stay on the turret as it moves.",
      },
      {
        label: "Built with",
        text: "C++, and GSC, the scripting language the system started in.",
      },
    ],
  },
  {
    slug: "battle-chatter",
    tags: ["C++", "GDT editor", "Tree evaluation"],
    name: "Battle chatter",
    desc: "Soldier conversations, Call of Duty",
    kind: "Call of Duty: Modern Warfare 4 / Soldier dialogue system / 2026",
    lede: "I rebuilt how soldiers talk to each other in Call of Duty: Modern Warfare 4, so conversations start themselves from what is happening instead of a designer placing every line by hand.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/battle-chatter-diagram.svg",
        alt: "Diagram: a root node branches into conditions such as being in combat for a number of seconds, being in fog, or hearing an explosion, and each condition leads to a conversation",
        width: 1600,
        height: 900,
      },
      caption: "The tree: conditions I wrote decide which conversation is allowed to play.",
    },
    rows: [
      {
        label: "",
        text: "Battle chatter is the soldiers talking to each other: calling out what they saw, reacting to an explosion you set off, warning that they are about to chase you in a car. The lines are written ahead of time, and the system decides which one plays and when. These lines make a world feel lived in, but only if they are logical and well timed. Before, the whole system lived in script and a designer had to trigger each line by hand.",
      },
      {
        label: "",
        text: "With a designer, I reworked the entire system so it flows on its own. It is one big tree in C++: the search starts at the root and walks down the branches until it reaches the conversation that should play. The shape of the tree lives in the studio's GDT editor, the tool where game assets are set up, where a designer can add whatever events they need and point each one at conversation assets. I wrote the code that lets the tree ask questions about the world, such as how long a soldier has been in combat or whether they are in fog, so each branch knows when it applies.",
      },
      {
        label: "",
        text: "I also built a filter so a conversation only plays if a player is close enough to hear it. Walk up to a soldier and they might say they just saw someone, react to your explosion, or say they are about to chase you.",
      },
      {
        label: "",
        text: "Then we ran into repetition. The events that trigger conversations can fire many times with many players around, so you could hear the same exchange over and over. I built a cooldown system that can be set on a whole tree, on a subtree, or on a single conversation, so the tree manager knows when it is the right moment to play something.",
      },
      {
        label: "",
        text: "Now a designer only has to build the right tree in the GDT editor and the conversations flow, with no hand-placed script. When they want control, they can use functions I gave them to stop a conversation or add custom behavior. The same tree also drives the noises of non-human characters like the quadrupeds.",
      },
      {
        label: "Built with",
        text: "C++, with the conversation tree built in the studio's GDT editor.",
      },
    ],
  },
  {
    slug: "foot-phase",
    tags: ["Python", "RBF kernel"],
    name: "Foot phase tool",
    desc: "Animation tool",
    kind: "Infinity Ward / Animation tooling / Python",
    lede: "I rebuilt an animation tool in Python so one click marks every footstep in a walk or run, replacing hand-placed marks on thousands of animations.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/foot-phase-diagram.svg",
        alt: "Diagram: the distance between the feet over one step forms a wave; its crossings mark each foot passing and its peaks mark each foot landing",
        width: 1600,
        height: 900,
      },
      caption:
        "The distance between the feet over one step forms a wave. Where it crosses the middle, one foot passes the other. At the peaks, a foot lands.",
    },
    rows: [
      {
        label: "The problem",
        text: "To blend one walk or run animation into another smoothly, the game needs to know where the feet are in each step. Every cycle gets four marks: right foot down, left foot down, and each foot passing the other. Animators placed those marks by hand, or relied on an older algorithm that broke whenever the motion data was noisy. I built a tool that finds them automatically.",
      },
      {
        label: "The idea",
        text: "Every walk cycle follows a pattern: the distance between the feet rises and falls like a wave, and its peaks and crossings are the four marks. I kept the old algorithm's starting idea of tracking that distance and how fast it changes, and rebuilt everything else.",
      },
      {
        label: "",
        text: "I got to take part in motion capture data collection at the studio, which helped inspire the technique.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/about/mocap.jpg",
            alt: "Two people in black motion capture suits and caps covered in colored markers, making silly faces at the camera",
            width: 768,
            height: 1024,
          },
          caption: "Doing motion capture for a crowd scene in the campaign.",
        },
      },
      {
        label: "Smoothing the noise",
        text: "Raw motion data is full of tiny bumps, and the old algorithm placed marks on them. I used a smoothing technique from machine learning (a radial basis function) to draw a clean line through the data. Because each animation has its own curve, I added a step that picks how wavy the line should be by minimizing its error against the data, so it neither fits too loosely nor too tightly.",
      },
      {
        label: "Better derivatives",
        text: "Some marks still landed in the wrong place because the slopes of the curve were calculated in hand-written loops that had errors. Computing them with NumPy, Python's numerical library, fixed that.",
      },
      {
        label: "Naming each pose",
        text: "Once the marks landed in the right places, I labeled them. A mark at a peak or valley of the foot-distance curve is a foot landing, and which way the curve is turning says which foot. A mark at a peak or valley of the velocity curve, which is where the distance curve crosses the middle, is one foot passing the other, and the same logic names the foot.",
      },
      {
        label: "What it does for animators",
        text: "Instead of hand-placing notes on thousands of animations, an animator clicks a button, a new track of marks appears in the animation editor, and they adjust any that look off. It is also much more accurate than the algorithm it replaced, and every mark can be traced to a peak or crossing on the curve, so it is easy to see why it landed where it did. I wanted the tool to take over the tedious part of the job without taking control away from animators, so they spend their time on judgment and craft and keep the last word on every mark.",
      },
      {
        label: "Where it stops",
        text: "It works on most animations. A few have a stretch of nearly still, slightly noisy motion at the start or end, which can create false marks, so I proposed letting animators drop notes where marks should start and end.",
      },
      {
        label: "Built with",
        text: "Python, NumPy, and an RBF kernel (a smoothing technique from machine learning).",
      },
    ],
  },
  {
    slug: "card-companion",
    tags: ["JavaScript", "TensorFlow.js", "Image classifier"],
    name: "Card companion",
    desc: "Picture-card companion",
    kind: "Prototype / Designed with Claire Niehaus",
    lede: "I designed and built a companion character that practices picture-card communication with children, together with a USC student who studies autism therapy.",
    hero: {
      media: {
        type: "video",
        src: "/portfolio/card-companion-demo.mp4",
        poster: "/portfolio/card-companion-demo-poster.jpg",
        alt: "Screen recording of the Card Companion: teaching it the child's cards, holding up a bubbles card to the camera, the pink character answering, and the therapist's session summary",
      },
      caption:
        "In this video: setup teaches it a child's own cards, a card held to the camera gets a response from the character, and the therapist's session summary follows.",
    },
    rows: [
      {
        label: "The starting point",
        text: "Many children on the autism spectrum don't use spoken language, and a common way to give them a voice is PECS, the Picture Exchange Communication System. The child hands a picture card of something they want to another person, who responds right away. It was developed in 1985 at the Delaware Autism Program, and it matters because the child is the one who starts the conversation, which earlier methods often didn't ask of them. I wanted to build a way for a child to practice that exchange between sessions with a therapist.",
      },
      {
        label: "Who I designed with",
        text: "I'm a game AI engineer, and I came to this knowing nothing about autism therapy. My friend Claire Niehaus, who is studying autism-related therapy at USC, became my guide. I asked her the questions I would have gotten wrong alone, like what kind of movement a child expects back when they present a card, and her answers changed the design in four ways.",
      },
      {
        label: "Every child is different",
        text: "Claire told me that every child needs and wants something different, and that the first step of the process is meeting the child and putting together a basic set of cards. So I made everything customizable per child. A therapist or parent fills in a short profile (the child's name, real items to match, how much the character moves, the pace), and every answer changes how the companion behaves. The cards it recognizes are the child's own.",
      },
      {
        label: "Sound is a choice",
        text: "She also told me that some children respond to sound and others don't, so I added a sound setting with three levels (off, soft or normal). With sound off, the words appear on screen and music is shown as notes.",
      },
      {
        label: "A character made for them",
        text: "Claire told me which shapes children tend to gravitate toward, and that guided how I drew the character.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/card-companion.jpg",
            alt: "A hand-drawn pink character waving as big blue bubbles float up, with the caption: You want big blue bubbles!",
            width: 1200,
            height: 760,
          },
          caption: "The character answers a “bubbles” card with “You want big blue bubbles!”",
        },
      },
      {
        label: "Start with first words",
        text: "My first prototype included words like \"yes\", but Claire explained that those aren't part of the first step of training, and that the tool should help children practice first words rather than teach anything complex. So I narrowed it to simple first cards: bubbles, music, no, help and dog.",
      },
      {
        label: "How it works",
        text: "In a short guided setup, a few seconds of video teaches it each of the child's own cards. A small image recognizer (MobileNet) turns every camera frame into a set of numbers, and a nearest-neighbor classifier (it compares what it sees to the examples it was taught) decides which card is being held. It also learns what \"no card\" looks like, so it only responds when a card is held still for about a second and it is at least 80% sure. The response itself comes from hand-designed behavior, the same kind of character behavior I build for games, so every reaction is predictable.",
      },
      {
        label: "Designed for safety",
        text: "Because the user is a child, I decided up front what it must never do. It is not a chatbot, and nothing it says is generated: it can only say what is on a short list of responses that the therapist can read and edit. It never goes online after setup, because the vision model downloads once and then runs on the device, and it never stores or sends video. It never prompts or pressures the child, it waits for them to start, and the \"no\" card always stops everything instantly. A grown-up brings the real items and the therapist reads the session summary, so it supports the people in a child's life instead of replacing them.",
      },
      {
        label: "What happened",
        text: "Claire watched a child try it, and it went well. They smiled and laughed while presenting cards, and afterward went back to practicing with their therapist.",
      },
      {
        label: "Built with",
        text: "JavaScript, TensorFlow.js, MobileNet (a small image-recognition network) and a nearest-neighbor classifier. Card pictures are from MyPECS.",
      },
    ],
    links: [
      { label: "Try the prototype", href: "/portfolio/card-companion.html" },
      { label: "Print the test cards", href: "/portfolio/card-companion-cards.pdf" },
    ],
  },
  {
    slug: "dancing-leg",
    tags: ["Python", "Motion capture", "In progress"],
    name: "Dancing leg",
    desc: "Predicting a missing leg",
    kind: "In progress / Motion capture / Python",
    lede: "I am testing how much the rest of a dancer's body reveals about a missing lower leg, starting with simple models and building toward motion matching.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/dancing-leg.gif",
        alt: "Animated skeleton dancing, seen from the front and side, with the real lower leg in black and three predicted versions in color",
        width: 700,
        height: 440,
      },
      caption: "The real lower leg is black. The colored legs are three different predictors guessing it.",
    },
    rows: [
      {
        label: "",
        text: "Can the rest of a moving body tell you what a missing leg should do? I hide part of one leg in recorded motion and ask different predictors to fill it in from everything else, using only what has already happened, the way a device worn on the body would have to. I trained in ballet for eleven years, and this project comes from that: a dancer's legs and torso move as one thought, so the rest of the body already holds clues about the part you cannot see.",
      },
      {
        label: "",
        text: "I start with simple predictors on purpose: the average pose, an echo that replays the other leg after a delay (a classic idea that works for walking), and a linear model that looks at the whole body. They set the bar that a neural network and motion matching, the technique game animators use to find the closest recorded pose, will have to beat. Every predictor follows two rules a real device would force on it. It never sees the hidden joints, and its guess at each moment uses only earlier frames. I also split the data so no dancer appears in both training and testing.",
      },
      {
        label: "",
        text: "My first finding was about the data. AIST++, a large set of dances reconstructed from video, has almost no usable ankle or toe motion, because the video poses stop at the ankle. I switched to DanceDB, professional dancers recorded with marker-based motion capture, where the feet are measured.",
      },
      {
        label: "",
        text: "On 49 DanceDB recordings, hiding the ankle and toe, the linear model's average ankle error was 20 degrees, against 28 degrees for the average pose and 34 degrees for the echo. The toe error was 14, 20 and 22 degrees. These averages weight each recording by its length. Two things stand out: the rest of a dancer's body does carry information about the missing foot, and the echo, which suits walking, does worse than guessing the average pose, because dancers use their legs differently.",
      },
      {
        label: "",
        text: "Looking at the recordings one at a time, the linear model beat the average-pose guess on 47 of 49. On 14 of them it cut the ankle error by more than 10 degrees, and on two it did slightly worse, so it does not help every dancer equally. It helped most where the average pose is far off, around 50 degrees, and least where a dancer's ankle already stays close to the average.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/dancing-leg-results.png",
            alt: "Scatter plot of ankle error for 49 dance recordings: the linear model's error against the average-pose guess's error, with almost every dot below the diagonal",
            width: 1400,
            height: 1040,
          },
          caption: "Each dot is one recording. Below the line, the linear model did better.",
        },
      },
      {
        label: "",
        text: "I also asked which parts of the body carry the signal. Showing the linear model only the legs and pelvis brought the ankle error from 28 degrees to 22. Adding the spine brought it to 21, and adding the arms and head to 20. So the legs do most of the work, and the upper body adds a smaller but steady gain that a method built only on the other leg, like the echo, cannot use. This is one run on one split of 49 recordings, so I treat it as a pattern to test further, not a settled result.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/dancing-leg-bodyparts.png",
            alt: "Bar chart of average ankle error: echo 33.7 degrees, average pose 27.9, linear model with legs and pelvis 22.4, plus spine 21.0, plus arms and head 19.5",
            width: 1400,
            height: 920,
          },
          caption: "Average ankle error in degrees. Lower is better.",
        },
      },
      {
        label: "",
        text: "Next I am writing the neural network and the motion matching predictor, then measuring where each one fails, such as turns and jumps. This is a study of prediction in simulation. It is not a prosthesis, and I make no claim about how a real device would feel.",
      },
      {
        label: "Built with",
        text: "Python, NumPy and SciPy, on DanceDB motion capture. Motion matching (searching recorded motion for the closest match) is next.",
      },
    ],
  },
  {
    slug: "faces-in-the-mountains",
    tags: ["Python", "OpenCV", "YOLOv8"],
    name: "Faces in the mountains",
    desc: "Finding faces in nature",
    kind: "Personal project / Computer vision / 2026",
    lede: "I built a program that searches nature photos for faces hiding in cliffs, rocks and clouds, the kind you glimpse in a mountainside for a second while driving.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/faces/hero-sandstone.jpg",
        alt: "A red sandstone rock formation against a cloudy sky, with a pink box around its upper left edge, where the rock forms the profile of a face looking left",
        width: 1600,
        height: 1160,
      },
      caption:
        "One of its finds: inside the pink box, the edge of the rock against the sky makes a face in profile, with a brow, a nose and lips, looking left.",
    },
    rows: [
      {
        label: "Where it started",
        text: "I live in LA and drive a lot. Every so often a mountainside lines up against the sky and I see a face, or the silhouette of someone standing on the ridge. A few seconds later the angle changes and it's just rock again. Perspective is everything: from one angle you see a face, from the next something else. Psychologists call this pareidolia, the brain's habit of finding faces in things that don't have them. I wanted to know if I could build something that finds these faces the way my brain does on its own.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/faces/finds.jpg",
            alt: "Six nature photos in a grid, each with a pink box around a face-like shape: a head on top of a rock pillar, rock profiles against the sky, a sea stack, a limestone cliff with two hollows like eyes, and a cumulus cloud",
            width: 1584,
            height: 1052,
          },
          caption: "Six more of its finds in real nature photos. Each pink box is where the model saw a face.",
        },
      },
      {
        label: "The first try",
        text: "I started with classic face detectors, the kind built into cameras, which look for a simple pattern of light and dark: two dark patches over a third. I ran them loosely over blurred and tilted copies of each photo and counted how often they agreed. They found plenty of \"faces,\" but almost none a person would point at. Pareidolia isn't three dark spots. It's a whole impression, and these detectors weren't built to have one.",
      },
      {
        label: "Learning from people",
        text: "So I trained a small object detector (YOLOv8, a fast network that draws boxes around things it recognizes) on Faces in Things, a dataset from MIT of about 4,500 photos where people drew boxes around the faces they saw in everyday objects. On 200 photos it had never seen, it found 61% of the faces people had marked, against 8% for the classic detectors, 69% of its finds were real instead of 32%, and it ran about 30 times faster.",
      },
      {
        label: "Then it fell for statues",
        text: "Its most confident finds in nature turned out to be carvings, sculptures and real animals. The reason was in the data: MIT labeled every face as accidental or designed, and 1,989 of them were designed, like a carved pumpkin. The model had learned that a face someone made on purpose counts. I retrained it on only the 2,524 accidental faces, and added filters that drop real people, animals, and anything with the long straight edges of something human-made.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/faces/first-model-favorites.jpg",
            alt: "Four photos with pink boxes: a face carved into a cliff, a sculpted troll face, a dog, and a squirrel",
            width: 1636,
            height: 400,
          },
          caption: "The first model's favorite \"faces\": a carving, a sculpture, a dog and a squirrel. All real faces, none of them accidental.",
        },
      },
      {
        label: "Teaching it my eye",
        text: "MIT's photos are mostly everyday objects, not landscapes, so I built a loop to teach the model what I see outdoors. A scanner pulls nature photos from Pixabay and Wikimedia Commons and runs the model on each one. Then I go through every find in a small tagging app and answer: face, or not a face. My answers retrain the model, and I test it on photos I tagged that it never trained on. Over two rounds I judged 812 finds from 3,131 photos.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/faces/tagging-app.jpg",
            alt: "The tagging app: a limestone cliff with a dashed pink box around two dark hollows like eyes, buttons for Face and Not a face, and the whole photo beside it",
            width: 900,
            height: 684,
          },
          caption: "My tagging app. The model's guess is in the pink box, and I answer with one key: face or not a face.",
        },
      },
      {
        label: "What changed",
        text: "On 108 photos held back for testing, the retrained model flagged 7% of the finds I had rejected, down from 35%, while keeping the same share of the faces I had accepted. It also ranked my real faces above my rejects far more reliably (0.78 against 0.57, where 0.5 is a coin flip). That test set held only 8 faces I had marked as real, so I treat the numbers as a direction, not a final score.",
        figure: {
          media: {
            type: "image",
            src: "/portfolio/faces/results.svg",
            alt: "Chart: the classic detector found 8% of faces and the trained model 61%; finds that were real rose from 32% to 69%; after learning from my judgments, rejects still flagged fell from 35% to 7%, photos flagged fell from 42 to 13, and ranking quality rose from 0.57 to 0.78",
            width: 1600,
            height: 900,
          },
          caption: "Top: classic detector against the trained model. Bottom: before and after learning from my judgments. Pink is the newer version.",
        },
      },
      {
        label: "Honest limits",
        text: "Silhouettes, half of my original idea, are still unsolved. I tried matching rock outlines against head, neck and shoulder shapes, but I accepted only 2 of the 161 figures it suggested, so that part is switched off until it gets the same learn-from-people approach the faces did. The face model also still misses many of the head-on-a-rock-pillar shapes I see often.",
      },
      {
        label: "Next",
        text: "On the road these faces exist for a few seconds, from one angle. The next step is dashcam footage: running the model on every frame of a drive to catch faces that appear briefly and vanish, which is closer to what I actually experience than a still photo.",
      },
      {
        label: "How I built it",
        text: "I built this with Claude as a coding partner. I came up with the idea, set the direction, made the design and data calls, and did all of the judging; Claude wrote most of the code.",
      },
      {
        label: "Built with",
        text: "Python, OpenCV, YOLOv8 trained with PyTorch, and MIT's Faces in Things dataset (Hamilton et al., ECCV 2024). Photos from Pixabay and Wikimedia Commons; the cloud is by Dmitry Makeev (CC BY-SA 4.0).",
      },
    ],
    links: [
      { label: "Open the interactive version", href: "/portfolio/faces-in-the-mountains.html" },
      { label: "MIT's Faces in Things dataset", href: "https://github.com/mhamilton723/FacesInThings" },
    ],
  },
  {
    slug: "steerable-images",
    tags: ["PyTorch", "CNN", "Linear regression"],
    name: "Steerable images",
    desc: "AI image research",
    kind: "Senior capstone research / Colgate University / 2024",
    lede: "With two teammates, I trained models to predict from an image alone how easily an AI image generator can be steered toward it.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/thesis-poster.jpg",
        alt: "Research poster: Exploring Generative AI, What Makes an Image Steerable?",
        width: 2400,
        height: 1953,
      },
      caption: "The research poster for the project.",
    },
    rows: [
      {
        label: "The question",
        text: "Image generators like DALL-E follow some prompts better than others. Steerability measures how few prompts it takes to get the image you want. We asked whether a model could predict how steerable an image is from the image alone.",
      },
      {
        label: "How we tested it",
        text: "We started from ArtWhisperer, a public dataset of more than 51,000 human attempts to steer an AI image generator toward a target picture. We trained two models on it: linear regression on yes or no features of each image (does it show nature, people, a city), and a convolutional neural network (CNN) that looks at the raw picture, resized to 128 by 128 pixels and trained for 10 epochs.",
      },
      {
        label: "What we found",
        text: "The CNN's mean squared error was under 0.0001, and the linear model's was 0.002. The most influential feature was whether an image was real or AI-generated, and the models were least accurate on real images. Our results matched ArtWhisperer's: nature and city images were more steerable (weights of 0.035 and 0.041), and art and fantasy images less (-0.023 and -0.056).",
      },
      {
        label: "Why it matters",
        text: "Understanding which features raise or lower steerability shows where text-to-image models can improve. That can cut the time and resources it takes to produce custom images for advertising, media and art. It also raised a question for us: the feature that mattered most was whether an image was AI-generated, which means these models behave differently on pictures made by other models than on the world they were trained to imitate.",
      },
      {
        label: "Honest limits",
        text: "The linear model's R-squared was 0.14, so those yes or no features explain only part of steerability, and we didn't have the time or resources to find out why certain features matter. Next, we would look for other features with a domain expert, add feature extraction inside the CNN, and have people interact with the images to measure their perceptions in real time.",
      },
      {
        label: "How we worked",
        text: "Emily Kociubes, Nyah Harrison and I did all of it together. We met to divide the work, shared our progress and gave each other opinions, and spent a lot of time working through problems in a room together.",
      },
      {
        label: "Built with",
        text: "PyTorch, a convolutional neural network (CNN), and linear regression.",
      },
    ],
    links: [
      { label: "Read the paper", href: "/thesis.pdf" },
      { label: "See the poster", href: "/thesis-poster.pptx" },
    ],
  },
  {
    slug: "lyric-rnns",
    tags: ["Python", "Keras", "Bidirectional LSTM"],
    name: "Lyric generation",
    desc: "Neural nets writing lyrics",
    kind: "Course project / Neural networks and deep learning / 2023",
    lede: "We trained neural networks to write song lyrics in the style of pop and progressive rock, then compared what each model picked up about its genre.",
    hero: {
      media: {
        type: "image",
        src: "/portfolio/lyric-loss.png",
        alt: "Training and validation loss over 50 epochs for single-direction and bidirectional models on rock lyrics",
        width: 1400,
        height: 568,
      },
      caption:
        "Training loss keeps falling in both models, but validation loss turns upward after about 25 epochs, a sign they have started memorizing the training lyrics. We stopped at 25.",
    },
    rows: [
      {
        label: "",
        text: "This was our final project for a deep learning course, built with Gillian Feder and Charlotte Ryan. We love music, and we wanted to see whether a recurrent neural network (a network that remembers the earlier words it has read) could write lyrics in the style of a genre, and what its output would say about that genre.",
      },
      {
        label: "",
        text: "We split a Kaggle dataset of 830 songs into pop and progressive rock. We split the lyrics into complete lines, so each line became one training example and each word one token. That exposed a bug where the last line of one song ran into the first line of the next, which we fixed by adding a line break to a copy of the data.",
      },
      {
        label: "",
        text: "We trained a standard LSTM (a type of recurrent network built to remember across long stretches of text) and a bidirectional LSTM, which also reads the lyrics in reverse. The loss plots favored the bidirectional one. Because validation loss started climbing after about 25 epochs, we cut training to 25 epochs and lowered the batch size to limit overfitting.",
      },
      {
        label: "",
        text: "To generate lyrics, we gave each model seed lines, from common lyric openings to the start of a Shakespeare poem to verses from other genres, and had it predict the next five words at three temperatures (a setting that lets less likely words in as it rises). The high-temperature output was the most interesting: some of it rhymed or nearly rhymed, the rock model leaned toward nature words like sun, stars and skylines along with eyes and time, and the pop model toward more explicit words.",
      },
      {
        label: "",
        text: "Pop had more than 19,000 lines to learn from and rock about 10,000, which may have affected how well each model captured its genre. If we continued, we would try less structured sequences, train first on a general text dataset, and convert audio to text to build a bigger dataset.",
      },
      {
        label: "",
        text: "The project left me with a question I still think about: when a model writes lyrics in the style of a genre, is it creating something, or copying the artists it learned from? The rhymes it produced were its own arrangement, but every word came from songs that people wrote.",
      },
      {
        label: "Built with",
        text: "Python and Keras, using a standard LSTM and a bidirectional LSTM.",
      },
    ],
    links: [
      {
        label: "Read the article",
        href: "https://medium.com/@paigemblum/lyric-generation-with-recurrent-neural-networks-dfedfc0b7d33",
      },
      { label: "See the code", href: "https://github.com/gillianfeder/SongLyricsML" },
    ],
  },
  {
    slug: "art",
    name: "Art",
    desc: "Code, glass, watercolor",
    kind: "Generative / Glass / Watercolor",
    lede: "I write code that generates art, make stained glass and glass pendants, and paint watercolors.",
    gallery: [
      [
        {
          media: {
            type: "image",
            src: "/portfolio/art/watercolor-sea.jpg",
            alt: "Watercolor of a pink sea creature covered in white dots, with a small orange fish, against blue and violet water",
            width: 2000,
            height: 1400,
          },
          caption: "Watercolor and ink",
        },
        {
          media: {
            type: "image",
            src: "/portfolio/art/watercolor-profile.jpg",
            alt: "Watercolor and ink of a blue figure in profile with a many-colored jester crown, facing a rainbow-washed form",
            width: 1700,
            height: 884,
          },
          caption: "Watercolor and ink",
        },
      ],
      [
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-leaves.jpg",
            alt: "Stained glass panel of red and orange leaves on green glass, hanging in a sunny window",
            width: 1024,
            height: 768,
          },
          caption: "Stained glass",
        },
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-leaves-design.jpg",
            alt: "Screenshot of Glass Eye 2000 design software showing the leaves panel with every glass piece numbered",
            width: 1024,
            height: 768,
          },
          caption: "Stained glass, in design software",
        },
      ],
      [
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-sun-valley.jpg",
            alt: "Stained glass panel of a sun over a green ski mountain with a Sun Valley banner, hanging in a snowy window",
            width: 1024,
            height: 768,
          },
          caption: "Stained glass",
        },
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-sun-valley-angle.jpg",
            alt: "The Sun Valley stained glass panel seen from the side on a windowsill, showing its red glass frame",
            width: 768,
            height: 1024,
          },
          caption: "Stained glass",
        },
      ],
      [
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-geometric.jpg",
            alt: "Square stained glass panel with a pink pinwheel flower inside a blue diamond, set in a yellow circle",
            width: 768,
            height: 1024,
          },
          caption: "Stained glass",
        },
        {
          media: {
            type: "image",
            src: "/portfolio/art/stained-glass-green-circle.jpg",
            alt: "Round stained glass piece in shades of green with one clear strip, hanging in front of a blue sky",
            width: 768,
            height: 1024,
          },
          caption: "Stained glass",
        },
      ],
      [
        {
          media: {
            type: "image",
            src: "/portfolio/art/glass-pendants.jpg",
            alt: "Two handmade glass pendants in an open palm: a round one with a turquoise flower and a clear teardrop holding small blue mushrooms",
            width: 768,
            height: 1024,
          },
          caption: "Lampworked glass",
        },
        {
          media: {
            type: "image",
            src: "/portfolio/art/glass-making.jpg",
            alt: "Paige in safety glasses melting a glass rod in a torch flame at a workbench, with the person behind her blurred",
            width: 768,
            height: 1024,
          },
          caption: "Lampworked glass, at the torch",
        },
      ],
    ],
    sections: [
      { id: "generative", label: "Generative", generative: true },
      { id: "glass", label: "Glass", rows: [1, 2, 3, 4] },
      { id: "watercolor", label: "Watercolor", rows: [0] },
    ],
    rows: [],
    garden: {
      caption:
        "Garden. Generative art, p5.js, made from data. Every flower is a U.S. weather or climate disaster that cost more than a billion dollars, 447 of them since 1980, blooming in the order they happened. Bigger flowers did more damage, and a red heart means people died. For years the garden grew slowly. Now it can barely hold them. Hover over a flower to see its name. Data from NOAA and Climate Central.",
    },
    radiance: { caption: "Radiance. Generative art, p5.js. It draws itself, and you can pause or restart it." },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNeighbors(slug: string): { index: number; next: Project } {
  const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
  return { index, next: projects[(index + 1) % projects.length] };
}

// Used by the home page Art section (components/Art.tsx).
export type Artwork = {
  src: string;
  alt: string;
  medium: string;
  title?: string;
  width: number;
  height: number;
  row: number;
};

// Shown without captions for now. Title and medium are kept here for later.
export const artworks: Artwork[] = [
  {
    src: "/portfolio/art/watercolor-sea.jpg",
    alt: "Watercolor of a pink sea creature covered in white dots, with a small orange fish, against blue and violet water",
    medium: "Watercolor and ink",
    width: 2000,
    height: 1400,
    row: 1,
  },
  {
    src: "/portfolio/art/watercolor-profile.jpg",
    alt: "Watercolor and ink of a blue figure in profile with a many-colored jester crown, facing a rainbow-washed form with a small blue shape between them",
    medium: "Watercolor and ink",
    width: 1700,
    height: 884,
    row: 1,
  },
  {
    src: "/portfolio/art/stained-glass-leaves.jpg",
    alt: "Stained glass panel of red and orange leaves on green glass",
    medium: "Stained glass",
    width: 1024,
    height: 768,
    row: 2,
  },
  {
    src: "/portfolio/art/stained-glass-sun-valley.jpg",
    alt: "Stained glass panel of a sun over a green ski mountain with a Sun Valley banner",
    medium: "Stained glass",
    width: 1024,
    height: 768,
    row: 2,
  },
  {
    src: "/portfolio/art/stained-glass-geometric.jpg",
    alt: "Square stained glass panel with a pink pinwheel flower inside a blue diamond",
    medium: "Stained glass",
    width: 768,
    height: 1024,
    row: 3,
  },
  {
    src: "/portfolio/art/stained-glass-green-circle.jpg",
    alt: "Round stained glass piece in shades of green with one clear strip",
    medium: "Stained glass",
    width: 768,
    height: 1024,
    row: 3,
  },
];
