import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import UserTypes "../types/users";
import EventTypes "../types/events";
import RegTypes "../types/registrations";
import UserLib "../lib/users";
import EventLib "../lib/events";
import RegLib "../lib/registrations";

module {
  // Returns (nextEventId, nextRegistrationId) after seeding
  public func initSeedData(
    users : List.List<UserTypes.User>,
    events : List.List<EventTypes.Event>,
    registrations : List.List<RegTypes.Registration>,
    nextEventId : Nat,
    nextRegistrationId : Nat,
  ) : (Nat, Nat) {
    // Only seed if no data exists yet
    if (users.size() > 0) {
      return (nextEventId, nextRegistrationId);
    };

    // --- Users ---
    let organizerId = Principal.fromText("aaaaa-aa");
    let participant1Id = Principal.fromText("2vxsx-fae");
    let participant2Id = Principal.fromText("yjbys-3qaaa-aaaab-qahaq-cai");
    let judgeId = Principal.fromText("rrkah-fqaaa-aaaaa-aaaaq-cai");

    ignore UserLib.createUser(users, organizerId, {
      name = "Alex Rivera";
      role = #Organizer;
      bio = "Passionate event organizer with 5+ years in tech events.";
      skills = ["Event Management", "Community Building", "Marketing"];
      portfolioUrl = "https://github.com/alexrivera";
    });

    ignore UserLib.createUser(users, participant1Id, {
      name = "Priya Sharma";
      role = #Participant;
      bio = "Full-stack developer passionate about AI and open source.";
      skills = ["React", "Node.js", "Python", "Machine Learning"];
      portfolioUrl = "https://github.com/priyasharma";
    });

    ignore UserLib.createUser(users, participant2Id, {
      name = "Liam Chen";
      role = #Participant;
      bio = "Blockchain developer and cybersecurity enthusiast.";
      skills = ["Solidity", "Rust", "Cybersecurity", "Web3"];
      portfolioUrl = "https://github.com/liamchen";
    });

    ignore UserLib.createUser(users, judgeId, {
      name = "Dr. Sarah Mitchell";
      role = #Judge;
      bio = "AI researcher and startup mentor with 10+ years experience.";
      skills = ["AI/ML", "Research", "Mentorship", "Data Science"];
      portfolioUrl = "https://github.com/sarahmitchell";
    });

    // --- Events ---
    var eId = nextEventId;

    let eventDefs : [(Text, Text, Text, Nat, EventTypes.RegistrationType, Text)] = [
      ("AI Hackathon 2026", "Build innovative AI solutions in 48 hours. Prizes worth $10,000.", "2026-06-15", 200, #ApprovalBased, "Hackathon"),
      ("Startup Pitch Competition", "Present your startup idea to top investors and win funding.", "2026-07-10", 100, #ApprovalBased, "Business"),
      ("Web Dev Bootcamp", "Intensive 3-day bootcamp covering React, Node.js, and cloud deployment.", "2026-05-20", 50, #Open, "Workshop"),
      ("Cybersecurity Summit", "Experts discuss the latest threats and defenses in cybersecurity.", "2026-08-05", 300, #Open, "Conference"),
      ("Blockchain Conference", "Explore the future of decentralized finance and Web3.", "2026-09-12", 250, #Open, "Conference"),
      ("Data Science Meetup", "Monthly meetup for data scientists to share insights and projects.", "2026-05-30", 80, #Open, "Meetup"),
      ("UI/UX Design Sprint", "Collaborative sprint to solve real-world design challenges.", "2026-06-25", 40, #ApprovalBased, "Workshop"),
      ("Cloud Workshop", "Hands-on workshop: AWS, GCP, and Azure for modern applications.", "2026-07-18", 60, #Open, "Workshop"),
      ("ML Challenge", "Compete to build the most accurate machine learning model.", "2026-08-22", 150, #ApprovalBased, "Competition"),
      ("IoT Lab", "Hands-on Internet of Things lab with sensors, microcontrollers, and connectivity.", "2026-09-05", 35, #Open, "Workshop"),
      ("Game Dev Jam", "72-hour game development jam — build a playable game from scratch and compete for prizes.", "2026-10-03", 120, #Open, "Competition"),
      ("DevOps & Platform Engineering Summit", "Deep dives into CI/CD pipelines, Kubernetes, and SRE best practices from industry leaders.", "2026-10-17", 280, #Open, "Conference"),
      ("Open Source Contributor Sprint", "Contribute to high-impact open source projects with guidance from core maintainers.", "2026-11-01", 60, #ApprovalBased, "Workshop"),
      ("Robotics & Automation Expo", "Showcase and workshop series featuring cutting-edge robotics, drones, and automation systems.", "2026-11-14", 200, #Open, "Conference"),
      ("AR/VR Builders Summit", "Hands-on sessions building immersive experiences with WebXR, Unity, and Unreal Engine.", "2026-10-25", 80, #ApprovalBased, "Workshop"),
      ("Mobile Dev Bootcamp", "Build production-ready mobile apps with React Native and Flutter in an intensive 2-day format.", "2026-06-06", 50, #Open, "Workshop"),
      ("Product Management Masterclass", "Learn how top PMs at hyper-growth startups define roadmaps, prioritize features, and ship fast.", "2026-07-26", 40, #ApprovalBased, "Workshop"),
      ("Quantum Computing Hackathon", "Explore quantum algorithms on real hardware — open to students and professionals alike.", "2026-11-22", 100, #ApprovalBased, "Hackathon"),
      ("Green Tech Innovation Challenge", "Hack on sustainable solutions for climate, energy, and the environment in 36 hours.", "2026-12-06", 150, #ApprovalBased, "Hackathon"),
      ("FinTech & Web3 Summit", "Executives, builders, and investors discuss the convergence of finance and decentralized tech.", "2026-12-12", 350, #Open, "Conference"),
      ("Developer Community Meetup", "Monthly casual meetup for developers to network, share side projects, and give lightning talks.", "2026-08-15", 90, #Open, "Meetup"),
      ("API Design & Architecture Workshop", "Best practices for designing scalable REST and GraphQL APIs, live coding and critique included.", "2026-09-20", 45, #Open, "Workshop"),
    ];

    for ((title, description, date, capacity, regType, category) in eventDefs.values()) {
      ignore EventLib.createEvent(events, eId, organizerId, {
        title;
        description;
        date;
        capacity;
        registrationType = regType;
        category;
      });
      eId += 1;
    };

    // --- Registrations ---
    let now = Time.now();
    var rId = nextRegistrationId;

    // Helper: register with given status override after creation
    func seedReg(
      userId : RegTypes.UserId,
      eventId : RegTypes.EventId,
      name : Text,
      email : Text,
      isOpen : Bool,
      overrideStatus : ?RegTypes.RegistrationStatus,
    ) {
      let view = RegLib.registerForEvent(
        registrations,
        rId,
        userId,
        {
          eventId;
          name;
          email;
          githubUrl = "https://github.com/user";
          skills = "React, Python";
          bio = "Enthusiastic developer.";
          utrId = "UTR" # debug_show(rId);
          screenshotUrl = "";
        },
        isOpen,
        now,
      );
      // Apply status override if provided
      switch (overrideStatus) {
        case (?s) {
          ignore RegLib.updateRegistrationStatus(registrations, view.id, s);
        };
        case null {};
      };
      // Increment event's registered count
      EventLib.incrementRegisteredCount(events, eventId);
      rId += 1;
    };

    // Priya: AI Hackathon (id=1, ApprovalBased) -> Approved
    seedReg(participant1Id, nextEventId, "Priya Sharma", "priya@example.com", false, ?#Approved);
    // Priya: Startup Pitch (id=2, ApprovalBased) -> Pending
    seedReg(participant1Id, nextEventId + 1, "Priya Sharma", "priya@example.com", false, ?#Pending);
    // Priya: Web Dev Bootcamp (id=3, Open) -> Approved (auto)
    seedReg(participant1Id, nextEventId + 2, "Priya Sharma", "priya@example.com", true, null);
    // Priya: ML Challenge (id=9, ApprovalBased) -> Rejected
    seedReg(participant1Id, nextEventId + 8, "Priya Sharma", "priya@example.com", false, ?#Rejected);

    // Liam: AI Hackathon (id=1, ApprovalBased) -> Pending
    seedReg(participant2Id, nextEventId, "Liam Chen", "liam@example.com", false, ?#Pending);
    // Liam: Blockchain Conference (id=5, Open) -> Approved (auto)
    seedReg(participant2Id, nextEventId + 4, "Liam Chen", "liam@example.com", true, null);
    // Liam: Cybersecurity Summit (id=4, Open) -> Approved (auto)
    seedReg(participant2Id, nextEventId + 3, "Liam Chen", "liam@example.com", true, null);
    // Liam: UI/UX Sprint (id=7, ApprovalBased) -> Rejected
    seedReg(participant2Id, nextEventId + 6, "Liam Chen", "liam@example.com", false, ?#Rejected);

    (eId, rId);
  };
};
