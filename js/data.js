// WonderDrobe Structured Content & Interactive Data
window.WonderDrobe = window.WonderDrobe || {};

window.WonderDrobe.DATA = {
  STORY_SCENES: [
    {
      id: 1,
      title: "Two Little Friends",
      badge: "Scene 1 of 6",
      narration: "Once upon a time, two little friends had a very big imagination.",
      surprises: [
        { label: "Tap the sunbeam", msg: "Warm golden light wakes up the room!" },
        { label: "Wave to Milo & Maya", msg: "Milo and Maya wave back with big smiles!" }
      ]
    },
    {
      id: 2,
      title: "A Mysterious Wardrobe",
      badge: "Scene 2 of 6",
      narration: "One day, they discovered a wardrobe full of wonderful surprises.",
      surprises: [
        { label: "Peek at the hangers", msg: "Colorful tiny outfits sway on wooden hangers!" },
        { label: "Check the baskets", msg: "Woven baskets hold tiny tools for every story!" }
      ]
    },
    {
      id: 3,
      title: "Who Shall We Be?",
      badge: "Scene 3 of 6",
      narration: "A new outfit meant a new adventure. But who would they become?",
      surprises: [
        { label: "Spin the magic stars", msg: "Twinkling stars swirl around the floating outfits!" },
        { label: "Hear the wardrobe hum", msg: "The wardrobe whispers: Pick any dream you like!" }
      ]
    },
    {
      id: 4,
      title: "A World of Professions",
      badge: "Scene 4 of 6",
      narration: "They could care, create, discover, protect and even explore the stars!",
      surprises: [
        { label: "Spot all five helpers", msg: "Doctor, Firefighter, Police Officer, Scientist, and Astronaut!" },
        { label: "Cheer for the team", msg: "Every helper makes the world brighter!" }
      ]
    },
    {
      id: 5,
      title: "Your Imagination, Your Adventure",
      badge: "Scene 5 of 6",
      narration: "There were no limits to their little adventures. Every day could bring a new story.",
      surprises: [
        { label: "Tap the rainbow path", msg: "A paper rainbow leads across sunny hills!" },
        { label: "Launch the mini rocket", msg: "Zoom! Up past the fluffy storybook clouds!" }
      ]
    },
    {
      id: 6,
      title: "What Will You Be Today?",
      badge: "Scene 6 of 6",
      narration: "Now it's your turn! Open the wardrobe and dream up your own adventure.",
      surprises: [
        { label: "Make a wish star", msg: "Your next big story begins right now!" },
        { label: "Open the little drawer", msg: "Inside are tiny tools waiting for your hands!" }
      ]
    }
  ],

  PROFESSIONS: {
    doctor: {
      id: "doctor",
      name: "Doctor",
      color: "#FFD8E3",
      accent: "#D95338",
      question: "Ready to help someone feel better?",
      fact: "Doctors use a stethoscope to listen to your heartbeat — lub-dub, lub-dub — just like a tiny drum!",
      narration: "Doctor adventure! Ready to help someone feel better? Grab your stethoscope and a cozy bandage — someone needs a caring check-up today.",
      accessories: [
        { name: "Stethoscope", icon: "🩺", note: "Listens gently to heartbeats and deep breaths!" },
        { name: "Cozy Bandages", icon: "🩹", note: "Fixes scraped knees with a warm smile." },
        { name: "Check-up Clipboard", icon: "📋", note: "Draws happy stars after every brave visit!" }
      ]
    },
    firefighter: {
      id: "firefighter",
      name: "Firefighter",
      color: "#FFD1B8",
      accent: "#D95338",
      question: "Ready to be a little everyday hero?",
      fact: "Firefighters wear bright yellow stripes so friends can spot them easily even through smoky clouds!",
      narration: "Firefighter adventure! Ready to be a little everyday hero? Put on your bright rescue jacket and boots — it's time to help the neighbourhood!",
      accessories: [
        { name: "Rescue Walkie-Talkie", icon: "📻", note: "Calls the team so everyone stays safe together!" },
        { name: "Water Hose Nozzle", icon: "💦", note: "Sprays cool water wherever it's needed." },
        { name: "Rescue Helmet Prop", icon: "⛑️", note: "Carried in the basket for big rescue missions!" }
      ]
    },
    police: {
      id: "police",
      name: "Police Officer",
      color: "#CBE7FF",
      accent: "#246194",
      question: "Ready to keep the neighbourhood safe and kind?",
      fact: "Community helpers like police officers help lost puppies and friends find their way back home!",
      narration: "Police Officer adventure! Ready to keep the neighbourhood safe and kind? Wear your shiny star badge and help everyone cross the street safely.",
      accessories: [
        { name: "Star Badge", icon: "⭐", note: "Shows neighbours a friendly helper is nearby." },
        { name: "Safety Whistle", icon: "🎵", note: "Signals cars to pause at the crosswalk!" },
        { name: "Clue Magnifier", icon: "🔎", note: "Helps find lost teddies and missing keys!" }
      ]
    },
    scientist: {
      id: "scientist",
      name: "Scientist",
      color: "#C7ECC1",
      accent: "#2E7A3C",
      question: "Ready to discover something new?",
      fact: "Scientists ask 'Why?' and 'What happens if...?' every single day — curiosity is their superpower!",
      narration: "Scientist adventure! Ready to discover something new? Grab your lab coat and mix colorful fizzing bubbles in the wonder lab!",
      accessories: [
        { name: "Rainbow Beakers", icon: "🧪", note: "Mixes safe, fizzy, colorful potions!" },
        { name: "Discovery Notebook", icon: "📓", note: "Sketches butterflies, leaves, and big ideas." },
        { name: "Lab Magnifier", icon: "🔬", note: "Spots tiny patterns on petals and pebbles!" }
      ]
    },
    astronaut: {
      id: "astronaut",
      name: "Astronaut",
      color: "#E4D3FC",
      accent: "#62439C",
      question: "Ready to bounce past the stars and moon?",
      fact: "In space, astronauts float like feathers because gravity is super gentle up among the stars!",
      narration: "Astronaut adventure! Ready to bounce past the stars and moon? Count down three, two, one, and launch your paper rocket!",
      accessories: [
        { name: "Paper Toy Rocket", icon: "🚀", note: "Ready to zoom past friendly planets!" },
        { name: "Moon Boots", icon: "🥾", note: "Made for giant bouncy steps on moon dust!" },
        { name: "Starlight Map", icon: "🗺️", note: "Guides your rocket past twinkling stars." }
      ]
    }
  },

  FRIENDS: [
    {
      id: "milo",
      name: "Milo",
      gender: "male",
      badge: "Sunny Explorer",
      badgeBg: "#FFE382",
      floralPhoto: "assets/images/friend-milo-floral",
      intro: "Hi! I'm Milo. I love sunny mornings, my orange flower outfit, and opening the wardrobe to see which adventure pops out first!",
      personality: "Curious, gentle, and always ready to lend a helping hand — especially when a friend needs cheering up.",
      favourite: "Listening to heartbeats with the wooden stethoscope and chasing fluffy clouds.",
      greeting: "Hi there! I'm Milo! Come open our magic wardrobe with me. Who should we dress up as today?"
    },
    {
      id: "maya",
      name: "Maya",
      gender: "female",
      badge: "Dream Weaver",
      badgeBg: "#FFD8E3",
      floralPhoto: "assets/images/friend-maya-floral",
      intro: "Hello! I'm Maya. Look at my two braided pigtails and pink ribbons! I love making up big stories in my rose floral dress.",
      personality: "Imaginative, brave, and full of joyful giggles. She never leaves a mystery unsolved!",
      favourite: "Launching paper rockets to the moon and painting rainbows on rainy afternoons.",
      greeting: "Hello friend! I'm Maya! I braided my hair with pink ribbons just for today's story. Let's dream up an adventure!"
    }
  ],

  STORY_TIME_TALES: [
    {
      id: "tale-doctor",
      title: "The Teddy Bear Check-Up",
      profession: "Doctor",
      tagColor: "#FFD8E3",
      duration: "35 sec",
      text: "Little Bear had a tiny tummy rumble! Doctor Maya put on her white coat and listened gently: 'Thump-thump, thump-thump!' With a warm cup of chamomile pretend-tea and a star sticker, Little Bear bounced right back to play."
    },
    {
      id: "tale-firefighter",
      title: "The Kite in the Apple Tree",
      profession: "Firefighter",
      tagColor: "#FFD1B8",
      duration: "35 sec",
      text: "Whoosh! A gust of wind carried Pip's yellow kite right up into the tallest apple branch. Firefighter Milo zipped up his bright red jacket, climbed up carefully, and brought the kite floating safely home!"
    },
    {
      id: "tale-scientist",
      title: "The Fizzy Rainbow Jar",
      profession: "Scientist",
      tagColor: "#C7ECC1",
      duration: "35 sec",
      text: "What happens when you mix lemon drops with baking soda? Pop, fizz, sparkle! Scientist Maya jotted down every bubble in her notebook and cheered as tiny rainbow droplets danced in the jar."
    },
    {
      id: "tale-astronaut",
      title: "Picnic on the Crescent Moon",
      profession: "Astronaut",
      tagColor: "#E4D3FC",
      duration: "35 sec",
      text: "Three, two, one — lift off! Astronaut Milo and Astronaut Maya floated past twinkling stars in their puffy white suits and shared moon-cheese sandwiches while waving down at blue Earth."
    }
  ],

  DISCOVERY_ITEMS: [
    {
      tool: "Stethoscope",
      emoji: "🩺",
      clue: "Which helper uses this to listen to your heartbeat?",
      answer: "doctor",
      reward: "Yes! Doctors listen to your heartbeat to make sure you feel tip-top!"
    },
    {
      tool: "Fire Rescue Hose",
      emoji: "🚒",
      clue: "Which helper uses a water hose and bright yellow stripes when rushing to help?",
      answer: "firefighter",
      reward: "Hurray! Firefighters wear bright stripes so friends can spot them easily!"
    },
    {
      tool: "Paper Rocket & Star Map",
      emoji: "🚀",
      clue: "Who wears a space suit to visit the moon and stars?",
      answer: "astronaut",
      reward: "Blast off! Astronauts explore high above the clouds among the stars!"
    },
    {
      tool: "Bubbling Test Tube",
      emoji: "🧪",
      clue: "Who mixes curious experiments in this glass tube?",
      answer: "scientist",
      reward: "Sparkle! Scientists test ideas and discover amazing new things!"
    },
    {
      tool: "Safety Whistle & Badge",
      emoji: "🔎",
      clue: "Who uses a badge and whistle to help keep neighbourhoods safe?",
      answer: "police",
      reward: "Awesome! Police officers help neighbourhoods stay friendly and safe!"
    }
  ],

  PRODUCT_HOTSPOTS: [
    {
      id: 1,
      x: 28,
      y: 52,
      title: "Two Handmade Plush Friends",
      summary: "Soft, huggable plush companions with stitched smiles, braided & yarn hair, and removable everyday floral outfits."
    },
    {
      id: 2,
      x: 50,
      y: 16,
      title: "Miniature Wooden Wardrobe",
      summary: "Warm wooden play cabinet with real hinged doors, hanging dowel rod, shelf cubbies, and smooth pull-out drawers."
    },
    {
      id: 3,
      x: 68,
      y: 33,
      title: "Removable Occupational Outfits",
      summary: "Kid-friendly dress-up coats and uniforms on tiny wooden hangers so little fingers can dress and switch roles easily."
    },
    {
      id: 4,
      x: 68,
      y: 57,
      title: "Profession Hats & Helmets",
      summary: "Tactile hats, caps, and helmets lined up on the middle shelf — ready for chef, police, firefighter, builder, or space play."
    },
    {
      id: 5,
      x: 70,
      y: 73,
      title: "Woven Storage Baskets & Drawers",
      summary: "Three tidy baskets and two lower drawers keep tiny stethoscopes, paintbrushes, walkie-talkies, and play tools organized."
    }
  ],

  PARENT_FAQS: [
    {
      q: "What age group is WonderDrobe designed for?",
      a: "WonderDrobe is thoughtfully created for children aged 4 and up. Outfits and accessories are sized for curious hands learning independent dressing, storytelling, and imaginative role-play."
    },
    {
      q: "What comes inside the WonderDrobe set?",
      a: "The prototype set includes two plush friends in their everyday floral outfits, a miniature wooden wardrobe with hangers, removable occupation outfits, matching hats/helmets, accessory baskets, and a QR story card."
    },
    {
      q: "How do we care for the plush dolls, outfits, and wooden wardrobe?",
      a: "Spot-clean the plush dolls and fabric outfits gently with a damp cloth and mild soap, then air dry away from direct heat. Wipe the wooden wardrobe with a soft dry or slightly damp cloth."
    },
    {
      q: "Does the QR digital experience require a login or app download?",
      a: "No! Scanning the QR code on the packaging opens the mobile-friendly WonderDrobe Story World straight in your phone browser — no accounts, passwords, ads, or personal data required."
    },
    {
      q: "Can children explore the website safely without sound blasting?",
      a: "Yes. Audio narration never autoplays. Kids or parents tap a clear speaker icon to listen, and every narration includes on-screen captions plus Stop and global Mute controls."
    }
  ]
};
