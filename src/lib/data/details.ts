// What a project's own page says, beyond the one line of its card: what it
// is, what it does, a few figures and pictures. One entry for each slug in
// projects.ts, except the Tartu bike analysis, which has a page written by hand.
//
// Every claim here was read off the product's own store page, site or README
// in December 2026. Prices are left out on purpose: they differ by country
// and change more often than this file.

export interface Picture {
  /** A file in /public/projects/shots. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** A line under the picture, where it needs a word of explanation. */
  caption?: string;
  /** The picture is dark in both themes, so its window is drawn dark too. */
  dark?: boolean;
}

export interface Detail {
  /** What kind of thing it is, in a few words: the line above the title. */
  kind: string;
  /** Two or three short paragraphs. */
  about: string[];
  /** What it does, each a short title and one sentence. */
  highlights: { title: string; text: string }[];
  /** The heading above them, where "What it does" does not fit: an analysis has findings. */
  highlightsTitle?: string;
  /** A few figures, at most four. */
  numbers?: { value: string; label: string }[];
  /** The site or the tool in pictures, for projects that are not on the App Store. */
  pictures?: Picture[];
  /** A picture of the tool that brings its own window, shown as it is and not in a frame. */
  figure?: Picture;
  /** A few lines that show it in use, drawn as a window on the page and on the card. */
  code?: { title: string; lines: string[] };
  /** More rows for the table of facts. */
  facts?: [string, string][];
  /** Small print under the text: who owns a name, what the project is not. */
  note?: string;
}

const picture = (name: string, alt: string): Picture => ({
  src: `/projects/shots/${name}.webp`,
  width: 1600,
  height: 1000,
  alt,
});

export const details: Record<string, Detail> = {
  hetku: {
    kind: 'Live transit map',
    about: [
      'Hetku puts every bus, tram, trolleybus and train of a city on one live map, with the real minutes at the stops around you. It covers more than 70 cities in the Netherlands, Finland, Estonia, Latvia and Lithuania.',
      'It is free, has no ads and needs no account. Where a town does not share live positions, its vehicles are placed by the timetable, and the app says so.',
      'I built the iOS app in SwiftUI and the Android app in Kotlin. The site is SvelteKit, and all three share one Firebase backend.',
    ],
    highlights: [
      {
        title: 'Vehicles drawn to scale',
        text: "Each vehicle is drawn from above at its true length and in its city's own colours, trams with their sections.",
      },
      {
        title: 'Smooth between updates',
        text: 'Positions arrive about every 10 seconds. Between them a vehicle follows the real shape of its route.',
      },
      {
        title: 'Live or scheduled',
        text: 'A green dot marks a time that comes from the vehicle itself. Times from the timetable are labelled as scheduled.',
      },
      {
        title: 'Follow a trip',
        text: 'The minutes stay on the Lock Screen and in the Dynamic Island, and a notification says when to get off.',
      },
      {
        title: 'Departure alerts',
        text: 'A warning comes a few minutes before your bus reaches your stop, on the days and hours you choose.',
      },
      {
        title: 'Cities are data',
        text: 'A city is added as data and not as code, so it shows up without an app update.',
      },
    ],
    numbers: [
      { value: '75', label: 'cities' },
      { value: '5', label: 'countries' },
      { value: '3,600+', label: 'lines' },
      { value: '76,000+', label: 'stops' },
    ],
    facts: [
      ['Android', '8 or newer'],
      ['Price', 'Free, no ads, no account'],
    ],
  },

  ringo: {
    kind: 'Budget app for Apple Pay',
    about: [
      'Ringo is a budget app for iPhone that logs an Apple Pay payment the moment you tap, and puts it in a category. There is no bank login.',
      "It works through one Shortcuts automation. When the iPhone is held to a reader, Shortcuts hands Ringo the amount, the merchant and the card's name. Card and online payments come in from a bank statement: a PDF, a CSV or pasted text.",
      'I built the app and its widget in SwiftUI, with a small Hono gateway behind them.',
    ],
    highlights: [
      {
        title: 'One Shortcuts action',
        text: "An automation runs when you tap to pay and hands the payment to Ringo's Log Payment action.",
      },
      {
        title: 'Four pieces of text',
        text: "The iPhone shares the amount, the merchant, the card's name and a name for the payment. Not your location, not what you bought.",
      },
      {
        title: 'Statements from any bank',
        text: 'Ringo reads a PDF or CSV statement, counts nothing twice and leaves out transfers between your own accounts.',
      },
      {
        title: 'Learns your shops',
        text: 'Every payment lands in a category. Correct one once and Ringo remembers the shop.',
      },
      {
        title: 'A quiet note',
        text: 'After a payment a note shows the amount and what is left this month, without naming the shop.',
      },
      {
        title: 'Daily pace',
        text: 'Home opens on what is left to spend this month and how much that is a day.',
      },
    ],
  },

  questlock: {
    kind: 'Habit app and app blocker',
    about: [
      "Questlock is a habit app for iPhone that locks the apps you pick, such as TikTok, Instagram and games, until the day's quests are done.",
      "The lock runs on Apple's Screen Time. The app is handed sealed tokens in place of app names, so it never learns which apps you lock.",
      'I built it in SwiftUI with Screen Time extensions and widgets, on a Hono and Postgres backend.',
    ],
    highlights: [
      {
        title: 'Locked until done',
        text: "Locked apps show Apple's shield until the last quest is checked off.",
      },
      {
        title: 'One emergency unlock',
        text: 'If you really need an app there is one unlock a day, and it costs XP.',
      },
      {
        title: 'Your own rule',
        text: 'Lock until every quest is done, only the major ones, or mornings only.',
      },
      {
        title: 'Streaks with a freeze',
        text: 'Perfect days build a streak, and one freeze a week saves it.',
      },
      {
        title: 'Ranks to climb',
        text: 'XP moves you up 19 enamel pins, from Wood to Legend.',
      },
      {
        title: 'Workouts and food',
        text: 'It also logs workouts with rest timers, and tracks calories by search, barcode or photo.',
      },
    ],
    numbers: [
      { value: '19', label: 'ranks, from Wood to Legend' },
      { value: '1', label: 'emergency unlock a day' },
      { value: '1', label: 'streak freeze a week' },
    ],
  },

  lift: {
    kind: 'Gym workout tracker',
    about: [
      'Lift is a workout tracker and lifting log for iPhone and Apple Watch, for people who train with weights and want every set written down fast.',
      'It has more than 1,300 exercises with animated demos and 30 ready programs. A plan generator builds one for you from your experience, your training days and your equipment.',
      'I built it in SwiftUI with Live Activities and a watchOS app, an Express backend and a Next.js site.',
    ],
    highlights: [
      {
        title: 'One tap per set',
        text: 'Weight and reps carry over from the last session, so most sets take a single tap.',
      },
      {
        title: 'On the wrist',
        text: 'On Apple Watch you complete sets, skip rest and see your heart rate live. Finished workouts are saved to Apple Health.',
      },
      {
        title: 'Rest timer on the Lock Screen',
        text: 'A Live Activity keeps the timer and the current exercise in view while the phone is locked.',
      },
      {
        title: 'Plan generator',
        text: 'A program for a full gym, for dumbbells and barbells, or for bodyweight at home.',
      },
      {
        title: 'Progress',
        text: 'Charts, personal bests, body measurements and progress photos show how the work adds up.',
      },
      {
        title: 'Free calculator',
        text: 'The site has a free one rep max calculator that averages the Epley, Brzycki and Lombardi formulas.',
      },
    ],
    numbers: [
      { value: '1,300+', label: 'exercises with animated demos' },
      { value: '30', label: 'programs' },
      { value: '3', label: 'formulas in the free 1RM calculator' },
    ],
  },

  savemyposts: {
    kind: 'Library for saved posts',
    about: [
      'SaveMyPosts collects the posts you save on Instagram, TikTok, X, YouTube, Pinterest and LinkedIn, or any web link, into one library.',
      'You never connect a social account. You open a post, tap Share and choose SaveMyPosts. The app gets the link and what the post shows publicly, and AI names it, tags it and files it.',
      'I built it as a native Swift app with a share extension, and a NestJS gateway behind it.',
    ],
    highlights: [
      {
        title: 'Saved from the share sheet',
        text: 'Open a post, tap Share, choose SaveMyPosts. There is no social login.',
      },
      {
        title: 'Named and filed by AI',
        text: 'AI reads the title, the caption and the preview image, then writes a name, a short summary and tags.',
      },
      {
        title: 'Details pulled out',
        text: "It picks out a place's address, a recipe's ingredients or a product's brand and price.",
      },
      {
        title: 'Search by meaning',
        text: 'Search in your own words. It finds a save even when those words are not in its title.',
      },
      {
        title: 'Shared collections',
        text: 'Share a collection with a public link, or invite friends to add their own saves to it.',
      },
      {
        title: 'One year ago today',
        text: 'A reminder brings back what you saved a year ago.',
      },
    ],
  },

  ripstop: {
    kind: 'Remote config for apps',
    about: [
      "Ripstop is remote config for apps that are already on people's phones. It comes with the two things most apps end up building for themselves: a required update wall and a maintenance switch.",
      'You set the oldest version you still support, and every older install meets a wall with one button to the store. Every payload is signed, and every failure falls back to the cached payload or to no wall, so an outage of Ripstop cannot lock anyone out.',
      'The service is not open yet. There is a waitlist, and the docs are public. It is built with Next.js, and with Hono on Cloudflare Workers.',
    ],
    highlights: [
      {
        title: 'Required update wall',
        text: 'Set the oldest supported version. Everything below it meets a wall with one button to the store.',
      },
      {
        title: 'Maintenance mode',
        text: 'One switch, and every build shows a sentence in place of a broken screen.',
      },
      {
        title: 'Typed values',
        text: 'Remote values come in four types: boolean, number, string and JSON.',
      },
      {
        title: 'Signed payloads',
        text: 'Every payload is signed with Ed25519 when it is published, over the exact bytes that are served.',
      },
      {
        title: 'Fails open',
        text: 'When the network or the service is down, the app uses its cached payload or shows no wall.',
      },
      {
        title: 'Five SDKs that agree',
        text: 'Flutter, React Native, Swift, Kotlin and Web all run the same 62 conformance vectors in CI.',
      },
    ],
    numbers: [
      { value: '5', label: 'SDKs' },
      { value: '62', label: 'conformance vectors' },
      { value: '4', label: 'value types' },
      { value: '6 h', label: 'between fetches, by default' },
    ],
    pictures: [
      picture('ripstop-1', "Ripstop's home page, with the SDK set up in three lines of Dart"),
      picture(
        'ripstop-2',
        'The quickstart in the docs: create an app, add the SDK, publish a rule',
      ),
    ],
    code: {
      title: 'main.dart',
      lines: [
        '// One key. The running version is read from the bundle.',
        "final ripstop = await Ripstop.init(apiKey: 'rs_pub_your_key');",
        '',
        '// Your values, live from the panel.',
        "final label = ripstop.values['checkout_button'];",
        '',
        '// The walls come free. Wrap once, then forget about it.',
        'runApp(RipstopShell(gate: ripstop, child: MyApp()));',
      ],
    },
    facts: [
      ['Status', 'Waitlist, docs are public'],
      ['SDK licence', 'MIT'],
    ],
  },

  beatzy: {
    kind: 'AI music generator',
    about: [
      'Beatzy is an iPhone app that turns a prompt, a few lines of lyrics or just an idea into a song with AI: vocals, beat and lyrics.',
      'You pick a style, such as pop, rap, EDM or lo-fi, and can change the beat, the lyrics or the vocals afterwards. The free tier gives four songs a day.',
      'I built it in SwiftUI, with a Node.js backend.',
    ],
    highlights: [
      {
        title: 'Prompt to song',
        text: 'Type a prompt and get a full song with vocals, a beat and lyrics.',
      },
      { title: 'Pick a style', text: 'Pop, rap, EDM, lo-fi and more.' },
      {
        title: 'Beat maker',
        text: 'It makes custom beats, from hip-hop rhythms to electronic ones.',
      },
      {
        title: 'Edit the result',
        text: 'After a song is made you can adjust its beat, its lyrics or its vocals.',
      },
      {
        title: 'Export and share',
        text: 'Tracks can be exported and shared with friends or on social media.',
      },
      { title: 'Free every day', text: 'The free tier gives four songs a day.' },
    ],
  },

  'smart-cv': {
    kind: 'Resume builder',
    about: [
      'Smart CV is a resume builder for iPhone. You fill in your details once, pick one of 12 templates and export a PDF.',
      'Five templates keep to a single plain column with standard headings, made for applicant tracking systems. Seven add sidebars, colour and a photo. One layout engine draws them all, so a long work history flows onto more pages.',
      'On the web there is a free ATS checker. It reads the PDF in your browser with fixed rules, and no AI.',
    ],
    highlights: [
      {
        title: 'Two kinds of template',
        text: 'Five single-column templates for applicant tracking systems, and seven design templates.',
      },
      {
        title: 'One layout engine',
        text: 'Every template comes from the same engine, so nothing is cut off at the end of a page.',
      },
      {
        title: 'AI cover letter',
        text: 'Upload your CV, enter the company and the position, choose a language and get a first draft.',
      },
      {
        title: 'CV score',
        text: 'AI rates a PDF from 1 to 10 for content, grammar and length, with comments.',
      },
      {
        title: 'PDF import',
        text: 'Import an old CV as a PDF and AI fills in the fields for you to review.',
      },
      {
        title: 'Free ATS checker',
        text: 'The web checker runs eight fixed checks in your browser. The file goes to no server and no AI.',
      },
    ],
    numbers: [
      { value: '12', label: 'templates' },
      { value: '26', label: 'languages' },
      { value: '8', label: 'checks in the free ATS checker' },
    ],
  },

  sumtube: {
    kind: 'Video summarizer',
    about: [
      'SumTube is an iPhone app that turns a YouTube video into a written summary, for when you want the points of a long video before you watch it.',
      "It reads the video's captions, auto-generated ones too, and writes a short, medium or detailed summary in one of nine languages. A video in one language can be summarized in another.",
    ],
    highlights: [
      {
        title: 'Three lengths',
        text: 'Short is a quick overview. Medium adds key points and takeaways. Detailed adds the topic, the audience and next steps.',
      },
      {
        title: 'Works from captions',
        text: 'It reads captions and subtitles, so a video without them cannot be summarized.',
      },
      {
        title: 'In your language',
        text: 'A video in another language can be summarized in any of the nine.',
      },
      {
        title: 'Paste a link',
        text: 'Regular videos, Shorts and short links all work, and Paste picks up the link you just copied.',
      },
      {
        title: 'History',
        text: "Every summary is saved with the video's title, channel and thumbnail.",
      },
    ],
    numbers: [
      { value: '9', label: 'summary languages' },
      { value: '3', label: 'summary lengths' },
    ],
  },

  dreamspace: {
    kind: 'AI interior design',
    about: [
      'DreamSpace is an iPhone app that redesigns a photo of your own room with AI. It is for planning a remodel, looking for decor ideas or seeing an empty room furnished.',
      'You pick one of six room types and describe the style in your own words. There is no style menu. The app asks the model to keep the structure of the room and to change the furniture, the colours, the materials and the decor.',
    ],
    highlights: [
      {
        title: 'Starts from your photo',
        text: 'Take a photo of the room or choose one from your library.',
      },
      {
        title: 'Six room types',
        text: 'Living room, bedroom, kitchen, bathroom, office or dining room.',
      },
      {
        title: 'Style in plain words',
        text: 'Describe the look in a short text and the app turns it into a detailed design brief.',
      },
      {
        title: 'Keeps the room',
        text: 'It aims to keep the basic structure and redesign what stands in it.',
      },
      { title: 'Virtual staging', text: 'A photo of an empty room comes back furnished.' },
      {
        title: 'Save and share',
        text: 'Save a design to Photos or send it to a partner or a contractor.',
      },
    ],
  },

  misbo: {
    kind: 'LEGO set database',
    about: [
      'Misbo is a LEGO set database: more than 16,900 sets since 1949 and their minifigures, searchable by name or by the number on the box.',
      'Every set gets a rarity score from 0 to 100, worked out from its age, its size, its exclusive minifigures and parts, and how it was sold. The score says how special a set is, not what it is worth.',
      'More than 1,400 sets can be turned around in 3D, from models that fans rebuilt brick by brick.',
    ],
    highlights: [
      {
        title: 'Rarity score',
        text: 'Each set gets a score from 0 to 100 and falls into one of five tiers, from Common to Legendary.',
      },
      {
        title: 'What counts',
        text: 'Age, size, exclusive minifigures and parts, and how the set was sold.',
      },
      {
        title: 'Sets in 3D',
        text: 'The fan models are simplified so that they show quickly on a phone.',
      },
      {
        title: 'A catalog kept by collectors',
        text: 'Names, years, piece counts and pictures come from Rebrickable, which is updated every day.',
      },
      {
        title: 'Where to buy',
        text: 'New from stores or used from collectors, in the country you live in.',
      },
      {
        title: 'Collections',
        text: 'Whole series in order, such as the Modular Buildings from Cafe Corner to today.',
      },
    ],
    numbers: [
      { value: '16,900+', label: 'sets since 1949' },
      { value: '16,700+', label: 'minifigures' },
      { value: '1,400+', label: 'sets in 3D' },
      { value: '146', label: 'themes' },
    ],
    pictures: [
      picture('misbo-1', "Misbo's home page: a search box and the set of the day"),
      picture('misbo-2', 'The rarity page: five tiers and what the score counts'),
      picture('misbo-3', 'The Modular Buildings collection, every set in the order it was built'),
    ],
    facts: [['Price', 'Free to browse, no account']],
    note: 'LEGO is a trademark of the LEGO Group, which does not sponsor, authorize or endorse Misbo.',
  },

  rightofway: {
    kind: 'Driving test practice',
    about: [
      'RightOfWay is free practice for the written driving test in the US, Great Britain, Canada and Australia, with questions written for your own state, province or country.',
      'Every answer shows why it is right and the page or section of the official handbook it comes from. Where the official sources do not say something, the site says so instead of guessing.',
      'In 92 short animated scenes two cars meet. You decide who had the right of way, then see the rule behind it.',
    ],
    highlights: [
      {
        title: 'A source on every answer',
        text: 'After each answer you see why it is right and where the handbook says it.',
      },
      {
        title: 'Animated road scenes',
        text: 'Watch two cars meet, decide who had the right of way, then see the rule.',
      },
      {
        title: 'Your side of the road',
        text: 'Right-hand traffic for the US and Canada, left-hand for Great Britain and Australia.',
      },
      {
        title: 'Your own region',
        text: '16 US states, Great Britain, 6 Canadian provinces and 4 Australian states.',
      },
      {
        title: 'Ten questions at a time',
        text: 'Take a round of ten as often as you like, with no sign up.',
      },
      {
        title: 'Road signs',
        text: 'Signs, signals and markings, each with the handbook it is taken from.',
      },
    ],
    numbers: [
      { value: '3,500+', label: 'practice questions' },
      { value: '92', label: 'animated road scenes' },
      { value: '27', label: 'test regions' },
      { value: '4', label: 'countries' },
    ],
    pictures: [
      picture('rightofway-1', "RightOfWay's home page: pick the country you take the test in"),
      picture('rightofway-2', "Who's at fault: road scenes drawn from the handbooks' rules"),
      picture('rightofway-3', 'Road signs, signals and markings, each with its source'),
    ],
    facts: [['Price', 'Free on the web, no sign up']],
    note: 'RightOfWay is an independent study tool and is not affiliated with any government agency.',
  },

  'nordic-bikes': {
    kind: 'City bike analysis',
    about: [
      'Nordic bikes follows 41 million city bike rides in Oslo, Bergen, Trondheim, Helsinki and Tartu. Every city is cleaned the same way and asked the same questions, so the answers can stand side by side.',
      "It also holds one experiment for my master's thesis at the University of Tartu: does a model that knows the streets forecast bike demand better? For stands with a history the answer is no. Streets decide where people ride, not how tomorrow differs from today.",
      'The work is one Python package, bikelab, that takes a city from its published files to its page. Norway, Helsinki and Tartu each have a project and a page of their own.',
    ],
    highlightsTitle: 'What came out',
    highlights: [
      {
        title: 'Four cities, one thermometer',
        text: 'From 15 degrees down to 5, Oslo, Bergen, Trondheim and Helsinki each lose between 25 and 30 percent of their rides.',
      },
      {
        title: 'In every city the lane wins',
        text: 'At the same distance, a route with cycling infrastructure all the way draws between 26 percent (Trondheim) and 102 percent (Helsinki) more rides than one without.',
      },
      {
        title: 'The past already knows the street',
        text: 'For stands with a history neither graph matters: they change the squared error by less than 0.4 percent in Oslo, Bergen, Trondheim and Helsinki.',
      },
      {
        title: 'An attempt to break the result',
        text: "I erased 20 percent of Bergen's rides by a rule that only streets explain. A network that has never seen a street found 85 percent of the rule on its own.",
      },
      {
        title: 'The best model for Tartu has never been there',
        text: 'One month is too short to train on. A network trained on the four other cities explains 59 percent of the change in Tartu, the plain habit of a stand 56.',
      },
      {
        title: 'Scored on weeks it has not seen',
        text: 'Everything is scored on the last five weeks of each city, the last week in Tartu, next to plain rules, boosted trees and two placebos.',
      },
    ],
    numbers: [
      { value: '41 million', label: 'rides' },
      { value: '5', label: 'cities' },
      { value: '23.9 million', label: 'of the rides are from Helsinki' },
      { value: '17.2 million', label: 'from Oslo, Bergen and Trondheim' },
    ],
    pictures: [
      {
        src: '/projects/shots/nordic-bikes-1.webp',
        width: 1360,
        height: 680,
        dark: true,
        alt: 'Line chart for Oslo, Bergen, Trondheim and Helsinki: rides on a day of a given temperature, compared with a day of 15 degrees. The four lines run close together, and at 5 degrees each city has 25 to 30 percent fewer rides.',
        caption:
          "Rides by the temperature of the day, drawn from the project's own results. The four cities fall along almost the same line.",
      },
    ],
    code: {
      title: 'zsh',
      lines: [
        '# Trondheim, from the published files to its numbers',
        '$ git clone https://github.com/meliharik/nordic-bikes && cd nordic-bikes',
        '$ pip install -e ".[learn,pages]"',
        '$ python -m bikelab.sources norway data',
        '$ python -m bikelab.run trondheim --data data --context context --out results',
      ],
    },
    facts: [
      ['Cities', 'Oslo, Bergen, Trondheim, Helsinki, Tartu'],
      ['Requires', 'Python 3.11 or later'],
      ['Licence', 'MIT, for the code'],
    ],
    note: 'Rides in the chart: Oslo, Bergen and Trondheim Bysykkel (NLOD 2.0), Helsinki Region Transport and City Bike Finland (CC BY 4.0). Weather: Open Meteo (CC BY 4.0).',
  },

  portman: {
    kind: 'macOS menu bar app',
    about: [
      'Portman is a native macOS menu bar app that lists every TCP port your own processes are listening on. It replaces the routine of running lsof and then kill: one click stops the process that holds a port.',
      'It runs lsof every two seconds and reads the result, so it needs no admin rights and shows only your own processes. A click sends SIGTERM first, and SIGKILL 1.5 seconds later if the process is still alive.',
      'It is written in SwiftUI, lives only in the menu bar and installs from its own Homebrew tap or from a DMG.',
    ],
    highlights: [
      {
        title: 'A live list',
        text: 'Every listening TCP port of your processes, refreshed every two seconds.',
      },
      {
        title: 'A gentle stop first',
        text: 'A click sends SIGTERM, then SIGKILL after 1.5 seconds if the process is still alive.',
      },
      {
        title: 'Built on lsof',
        text: 'The scan runs lsof and parses its output, so it needs no admin rights.',
      },
      {
        title: 'Search and copy',
        text: 'Filter by port or command name, and copy the port, the PID or the full command.',
      },
      {
        title: 'No sandbox, on purpose',
        text: 'It has to run lsof and signal other processes, which the App Sandbox does not allow.',
      },
      { title: 'Homebrew cask', text: 'It installs from its own tap with two commands.' },
    ],
    numbers: [
      { value: '1', label: 'click to stop a process' },
      { value: '2 s', label: 'between scans' },
      { value: '1.5 s', label: 'from SIGTERM to SIGKILL' },
    ],
    figure: {
      src: '/projects/shots/portman-1.webp',
      width: 852,
      height: 1052,
      alt: 'The Portman popover: a list of listening ports, each with its command, its process and a button that stops it',
    },
    code: {
      title: 'zsh',
      lines: [
        '# instead of lsof | grep, then kill -9',
        '$ brew tap meliharik/portman',
        '$ brew install --cask portman',
      ],
    },
    facts: [
      ['Requires', 'macOS 15 or later'],
      ['Version', '0.1.0'],
      ['Licence', 'MIT'],
    ],
  },

  'edge-llm-cluster': {
    kind: 'Distributed LLM inference',
    about: [
      'edge-llm-cluster is a way to run one LLM on the spare devices of a Wi-Fi network by splitting its layers between them, so that a model too big for any one device can still run. Each device keeps its own layers and its own cache, and only a small hidden state crosses the network for each token.',
      'It is early work. What exists so far is the coordinator, a worker for the Mac, the wire protocol, and a tool that checks a split model against the whole one, token for token. Workers for phones and tablets are on the roadmap, the first run across real devices is still ahead, and there are no measured speeds yet.',
      'It is written in Swift on MLX.',
    ],
    highlights: [
      {
        title: 'A pipeline of shards',
        text: 'The layer stack is cut into contiguous shards, one per device, sized by the memory each device can spare.',
      },
      {
        title: 'Small hidden states',
        text: 'For each token one hidden state of about 4 to 8 KB crosses a device boundary.',
      },
      {
        title: 'An open wire protocol',
        text: 'The format is a written spec, so a worker can be written in any language that can run a range of layers.',
      },
      {
        title: 'Found by mDNS',
        text: 'Devices find each other on the network and get a layer range by the memory they report.',
      },
      {
        title: 'A token-exact check',
        text: 'A proof tool splits the model in two, sends every boundary through the real wire format and compares the output.',
      },
      {
        title: 'A live dashboard',
        text: "The coordinator serves a page with each device's memory, layer range and latency per token.",
      },
    ],
    numbers: [
      { value: '4 KB', label: 'per token between two devices, 3B model' },
      { value: '8 KB', label: 'the same for an 8B model' },
    ],
    pictures: [
      {
        src: '/projects/shots/edge-llm-cluster-1.webp',
        width: 1360,
        height: 680,
        alt: 'The cluster dashboard: a card for each device with its memory quota, its range of layers and its latency per token',
        caption: 'The dashboard in demo mode. The four devices on it are simulated.',
      },
    ],
    code: {
      title: 'zsh',
      lines: [
        '# the proof: sharded output must match the unsharded model token for token',
        '$ swift run -c release pipeline-proof',
        '',
        '# the dashboard, with simulated devices',
        '$ swift run edge-coordinator --demo',
        '# then open http://localhost:8080',
      ],
    },
    facts: [
      ['Status', 'Early, one machine so far'],
      ['Requires', 'Apple Silicon Mac, Xcode 26'],
      ['Licence', 'MIT'],
    ],
  },

  'geo-fencing-engine': {
    kind: 'Spring Boot service',
    about: [
      'A Spring Boot service that takes GPS points from scooters and checks them against no-parking zones stored as polygons.',
      'Zones are cached in Redis as WKT text and tested in memory with JTS. Behind the cache sits PostGIS, with a GiST index on the geometry column. I built it to practise spatial indexing, caching and rate limiting, so it is a demonstration and not a service that carries real traffic.',
    ],
    highlights: [
      {
        title: 'Polygons in Redis',
        text: 'Zone polygons are cached as WKT text, warmed at start and refreshed every 30 minutes.',
      },
      {
        title: 'Checks in memory',
        text: 'Each GPS point is tested against the cached polygons with JTS.',
      },
      {
        title: 'PostGIS behind it',
        text: 'The zones table has a GiST index on its geometry column, and a query against it is the fallback.',
      },
      {
        title: 'No double alerts',
        text: 'A scooter in the same zone does not raise a second violation for five minutes.',
      },
      {
        title: 'Stale points dropped',
        text: 'GPS events older than 60 seconds are ignored.',
      },
      {
        title: 'HTTP and WebSocket',
        text: 'Points arrive over HTTP, or over a WebSocket that speaks STOMP.',
      },
    ],
    numbers: [
      { value: '5 min', label: 'before a repeat violation counts' },
      { value: '30 min', label: 'between cache refreshes' },
      { value: '60 s', label: 'until a GPS point is stale' },
    ],
    code: {
      title: 'zsh',
      lines: [
        '$ docker-compose up -d',
        '$ mvn spring-boot:run',
        '',
        '# a scooter inside the sample zone',
        '$ API=http://localhost:8080/api/geofencing',
        '$ curl "$API/check-quick?scooterId=SC-001&lat=37.7800&lon=-122.4150"',
        '{',
        '  "status": "VIOLATION",',
        '  "message": "Zone violation detected!",',
        '  "scooterId": "SC-001",',
        '  "violations": [{ "zoneName": "Downtown SF Test Zone", "severity": "HIGH", … }]',
        '}',
      ],
    },
    facts: [
      ['Requires', 'Docker, Java 17, Maven'],
      ['Licence', 'MIT'],
    ],
  },

  'encrypted-messaging': {
    kind: 'Flutter graduation project',
    about: [
      'A Flutter chat app, called Securely in the app, that encrypts each message with RSA on the phone before it is stored in Firestore.',
      "A 2048-bit key pair is made on the device at the first sign in. The private key stays on the phone. Each message is encrypted twice, once with the receiver's public key and once with the sender's, so both sides can read the conversation.",
      'It was a two-person graduation project at Bursa Uludağ University, presented at the ICETI conference in 2024. It is a study of the mechanism more than a finished messenger: the message history is encrypted, the preview line in the chat list is not yet.',
    ],
    highlights: [
      {
        title: 'Keys made on the phone',
        text: 'A 2048-bit RSA key pair is generated when a new user signs in.',
      },
      {
        title: 'The private key stays',
        text: 'It is kept on the device and is not sent to the server.',
      },
      {
        title: 'Encrypted twice',
        text: 'Every message is stored as two ciphertexts, one for each side of the chat.',
      },
      {
        title: 'Nothing in the push',
        text: 'A notification says only that there is a new message, never what it says.',
      },
      {
        title: 'Phone number sign in',
        text: 'Users sign in with a phone number and an SMS code, through Firebase Auth.',
      },
    ],
    numbers: [
      { value: '2048', label: 'bit RSA keys' },
      { value: '2', label: 'ciphertexts per message' },
    ],
    code: {
      title: 'end2end_messaging',
      lines: [
        '// verify_number.dart: a key pair, made on the phone',
        'key = await RSA.generate(2048);',
        '',
        '// chat_screen.dart: one ciphertext for each side of the chat',
        "'messageForReceiver': await encryptMsg(messageController.text),",
        "'messageForSender': await encryptMsgForSender(messageController.text),",
        '',
        '// functions/index.js: the push never carries the text',
        'const contentMessage = "You have a new message.";',
      ],
    },
    facts: [
      ['Presented at', "ICETI'24"],
      ['Requires', 'Flutter, your own Firebase project'],
    ],
  },

  'ripstop-sdks': {
    kind: 'Open source client libraries',
    about: [
      'These are the open source client libraries of Ripstop, my remote config service for shipped apps: one each for Swift, Kotlin, Flutter, React Native and the web.',
      'Each one fetches a signed config, checks its Ed25519 signature on the device and returns a decision: a required update, a nudge, maintenance or nothing. All five run the same 62 test vectors, so no two platforms can disagree. All five fail open: a dead network or a bad signature never locks an app.',
      'They are MIT licensed and not on the package registries yet, so for now they install straight from their git repositories. The service behind them is still on a waitlist.',
    ],
    highlights: [
      {
        title: 'Signed and verified',
        text: 'Every payload is signed with Ed25519 and checked on the device against a pinned key.',
      },
      {
        title: 'Fails open',
        text: 'With no network and no cache the SDK returns none, and the app runs as normal.',
      },
      {
        title: 'Walls survive offline',
        text: 'Once a wall is up, losing the network does not clear it. Only a fresh signed payload does.',
      },
      {
        title: 'Shared test vectors',
        text: 'All five SDKs run the same 62 golden vectors from one file.',
      },
      {
        title: 'Values in the same payload',
        text: 'Remote config values travel with the rules, so reading one costs no extra request.',
      },
      {
        title: 'Walls included',
        text: 'Swift, Flutter and React Native ship the update and maintenance screens. Kotlin and web return the decision.',
      },
    ],
    numbers: [
      { value: '5', label: 'SDKs' },
      { value: '62', label: 'shared test vectors' },
      { value: '6.5 KB', label: 'the web SDK, gzipped' },
      { value: '6 h', label: 'a payload stays fresh, by default' },
    ],
    code: {
      title: 'ripstop-flutter',
      lines: [
        'switch (await ripstop.check()) {',
        '  case RsForceUpdate(:final title, :final body, :final storeUrl):',
        '    // Blocked. Not dismissible.',
        '  case RsSoftUpdate(:final title, :final canSnooze):',
        '    // A nudge. `ripstop.snooze()` records it and re-evaluates.',
        '  case RsMaintenance(:final message, :final endsAt):',
        '    // You are down on purpose.',
        '  case RsNone():',
        '    // Carry on.',
        '}',
      ],
    },
    facts: [
      ['Status', 'Not released yet'],
      ['Licence', 'MIT'],
    ],
  },

  'twitter-wrapped': {
    kind: 'Year in review for X',
    about: [
      'Twitter Wrapped turns your own activity on X into a year in review: a short story of slides, and a picture you can share at the end.',
      "A Chrome extension scrolls your profile in your own logged in session and reads the likes, reposts and views of each post from the page. It works out the stats and hands them to a React app, which shows them. The stats stay in the browser's local storage.",
      'I built it in a day for the end of 2025. It reads 2025 and 2024, it runs next to a local dev server with your own Firebase project, and a few of its slides are for fun more than for measurement.',
    ],
    highlights: [
      {
        title: 'The extension collects',
        text: 'It reads your own posts from your logged in session and hands the result to the web app.',
      },
      {
        title: 'Read off the page',
        text: 'Likes, reposts and views come from the page itself as the extension scrolls your profile.',
      },
      {
        title: 'Stats stay local',
        text: "The finished stats are saved in the extension's local storage.",
      },
      {
        title: 'Two years',
        text: 'It collects 2025 and 2024, so one year can be set against the other.',
      },
      {
        title: 'A picture to share',
        text: 'The last slide draws a summary on a canvas that you can download or post.',
      },
      {
        title: 'Sign in with X',
        text: 'The web app signs you in with your X account, through Firebase Auth.',
      },
    ],
    numbers: [
      { value: '7', label: 'slides in the story' },
      { value: '2', label: 'years compared' },
    ],
    code: {
      title: 'Wrapped.jsx',
      lines: [
        '// the story, slide by slide',
        'const base = [',
        "  { id: 'views', title: 'Viral Moment' },",
        "  { id: 'timer', title: 'Lost Time' },",
        "  { id: 'age', title: 'Twitter Age' },",
        "  { id: 'engagement', title: 'Impact' },",
        "  { id: 'quiz', title: 'Pop Quiz' },",
        '];',
        "if (stats?.topTweet) base.push({ id: 'topTweet', title: 'MVP Tweet' });",
        "base.push({ id: 'summary', title: '2025 Recap' });",
      ],
    },
    facts: [['Requires', 'Node, Chrome, a Firebase project']],
    note: 'Not affiliated with X Corp.',
  },

  'flutter-clean-mvvm-starter': {
    kind: 'Architecture template',
    about: [
      'A Flutter starter that lays out Clean Architecture with MVVM in a feature-first folder structure.',
      'It ships one worked example: an auth module with login, token refresh and a cached user, built on Riverpod, Dio, GetIt and Freezed. The comments say why each choice was made, so it also reads as a walk through the pattern.',
      'There is no backend behind it. You point it at your own API.',
    ],
    highlights: [
      {
        title: 'Three layers',
        text: 'Presentation, domain and data, each in its own folder inside a feature.',
      },
      {
        title: 'Errors as values',
        text: 'Repositories and use cases return Either<Failure, Data> instead of throwing.',
      },
      {
        title: 'Token refresh',
        text: 'A Dio interceptor spots a 401, refreshes the token and retries the request.',
      },
      {
        title: 'Riverpod view models',
        text: 'A view model is a notifier that holds the state and calls the use cases.',
      },
      {
        title: 'Dependency injection',
        text: 'Dependencies are wired with GetIt and Injectable.',
      },
      {
        title: 'Tokens in secure storage',
        text: 'Tokens go into FlutterSecureStorage, with encrypted shared preferences on Android.',
      },
    ],
    numbers: [
      { value: '3', label: 'layers' },
      { value: '9', label: 'kinds of failure' },
    ],
    code: {
      title: 'lib/',
      lines: [
        'core/                  di, error, network, router, storage',
        'features/',
        '└── auth/',
        '    ├── data/          datasources, models, repositories',
        '    ├── domain/        entities, repositories, usecases',
        '    └── presentation/  providers, screens',
        '',
        '# generate the code, then run',
        '$ flutter pub run build_runner build --delete-conflicting-outputs',
        '$ flutter run',
      ],
    },
    facts: [
      ['Requires', 'Dart 3.8 or later'],
      ['Licence', 'MIT'],
    ],
  },

  'flutter-chrome-extensions': {
    kind: 'Two example extensions',
    about: [
      'Two Chrome extensions built with Flutter web on Manifest V3. One is a bare starter that runs the default counter app in the popup. The other lists the price and the 24 hour change of the top 100 coins.',
      'Together they show what a Flutter extension needs: a build with the CSP flag, because Chrome blocks eval in extensions, a manifest in the web folder, and a popup size set in the HTML.',
      'I wrote them in 2022 as an experiment and refreshed them once since. They are small on purpose.',
    ],
    highlights: [
      {
        title: 'A CSP safe build',
        text: "Chrome does not allow eval inside extensions, so the app is built with Flutter's CSP flag.",
      },
      {
        title: 'Manifest in the web folder',
        text: 'Flutter compiles to plain web assets, and web/manifest.json makes them an extension.',
      },
      {
        title: 'Popup size in HTML',
        text: 'The size of the popup is an inline style on the html tag.',
      },
      {
        title: 'Crypto tracker',
        text: 'Prices, logos and 24 hour change for the top 100 coins, from the CoinPaprika API with no key.',
      },
      {
        title: 'The smallest starter',
        text: 'The default Flutter counter app, running inside an extension popup.',
      },
    ],
    numbers: [
      { value: '2', label: 'extensions' },
      { value: '100', label: 'coins in the tracker' },
    ],
    code: {
      title: 'bitcoin_tracker',
      lines: [
        '# web/manifest.json makes the Flutter build an extension',
        '"name": "Crypto Tracker",',
        '"action": { "default_popup": "index.html", … },',
        '"manifest_version": 3',
        '',
        '# no eval inside an extension, so build with the CSP flag',
        '$ flutter build web --csp',
        '# then, in chrome://extensions, load build/web unpacked',
      ],
    },
  },
};
