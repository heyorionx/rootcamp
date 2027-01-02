/* Rootcamp shared game registry. Engines and covers are shared; each course supplies its own verified pack in courses/<id>/games.json.
   scope: omitted = any course, or a list of course ids that may show the game. */
window.RC_GAMES = [
    { id: "pip", scope: ["nwit246"], pot: false, file: "pip.html", name: "Pip at the Gate", cat: "Commands and rules", skill: "cmd", acc: "lav", focus: "Build firewall commands, then test the rules", fs: "Build and test rules", ds: "Game for our UFW lab: build the commands, set the rules and decide who gets through the gate.",
      desc: "A game for our UFW lab. Build UFW firewall commands word by word, set allow and deny rules, then send visitors to the gate and see who gets through.",
      alt: "Pip at the Gate cover art: Pip the fox holds up a stamp beside a lavender village gate while the gatekeeper raccoon peeks over it." },
    { id: "reds", pot: true, file: "reds.html", name: "Red’s Way Home", cat: "Put in order", skill: "seq", acc: "amber", focus: "Put the steps in the correct order", fs: "Order the steps", ds: "Tap the steps of security procedures in the right order.",
      desc: "Practice cybersecurity procedures, protocol sequences and processes that must follow a specific order.",
      alt: "Red’s Way Home cover art: Little Red Riding Hood hurries down a forest path with her basket while a wolf lurks behind her." },
    { id: "hound", pot: true, file: "hound.html", name: "Hack & Hound", cat: "Detective cases", skill: "scn", acc: "mint", focus: "Investigate the evidence to solve the case", fs: "Solve the case", ds: "Read the evidence and work out which attack or concept it shows.",
      desc: "Investigate security incidents, analyze evidence and identify cyberattacks, vulnerabilities and security concepts.",
      alt: "Hack & Hound cover art: a detective beagle with a magnifying glass stands beside a cork board covered in paw-print clues." },
    { id: "sortit", pot: true, file: "sortit.html", name: "Sort It", cat: "Sorting", skill: "cls", acc: "blue", focus: "Sort terms into the right categories", fs: "Sort the terms", ds: "Drop each cybersecurity term into the category it belongs to.",
      desc: "Strengthen your understanding of cybersecurity terminology by sorting terms into their correct categories.",
      alt: "Sort it cover art: a raccoon in a red vest holds a parcel tagged with a paw print in a warehouse, beside a blue bin of boxes." },
    { id: "traps", pot: true, file: "traps.html", name: "Spot the Trap", cat: "Exam traps", skill: "trp", acc: "rose", focus: "Spot the misleading wording", fs: "Catch the tricks", ds: "Find the tricky wording before it fools you on the exam.",
      desc: "Recognize misleading exam wording, distinguish similar cybersecurity concepts and avoid common answer traps.",
      alt: "Spot the trap cover art: an owl in glasses and a purple bow tie holds a gold check medal in a library." }
];
