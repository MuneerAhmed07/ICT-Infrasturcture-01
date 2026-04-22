const quizData = [
  {
    "id": 1,
    "question": "Which certification is the entry-level standard for Data Center professionals?",
    "options": ["CDCP", "CDCS", "CDCE", "RCDD"],
    "correctAnswer": 0
  },
  {
    "id": 2,
    "question": "In a Data Center, the 'Hot Aisle/Cold Aisle' design is primarily used for:",
    "options": ["Fire suppression", "Airflow management and cooling efficiency", "Physical security", "Cable management"],
    "correctAnswer": 1
  },
  {
    "id": 3,
    "question": "Tier IV Data Center infrastructure according to Uptime Institute must have:",
    "options": ["99.671% availability", "99.741% availability", "99.991% availability", "99.995% availability (Fault Tolerant)"],
    "correctAnswer": 3
  },
  {
    "id": 4,
    "question": "Which protocol is commonly used for Voice over IP (VoIP) signaling?",
    "options": ["SIP", "FTP", "SNMP", "SMTP"],
    "correctAnswer": 0
  },
  {
    "id": 5,
    "question": "A PDU in a Data Center context stands for:",
    "options": ["Packet Data Unit", "Power Distribution Unit", "Primary Data Utility", "Personal Digital Unit"],
    "correctAnswer": 1
  },
  {
    "id": 6,
    "question": "What is the standard height of one Rack Unit (1U)?",
    "options": ["1.5 inches", "1.75 inches", "2.0 inches", "2.25 inches"],
    "correctAnswer": 1
  },
  {
    "id": 7,
    "question": "Which standard covers 'Telecommunications Infrastructure Standard for Data Centers'?",
    "options": ["TIA-942", "TIA-568", "ISO 9001", "IEEE 802.11"],
    "correctAnswer": 0
  },
  {
    "id": 8,
    "question": "In 'Structured Cabling,' the main cross-connect is usually located in the:",
    "options": ["Entrance Facility", "Equipment Room (ER)", "Telecommunications Room (TR)", "Work Area"],
    "correctAnswer": 1
  },
  {
    "id": 9,
    "question": "Which organization provides the RCDD (Registered Communications Distribution Designer) certification?",
    "options": ["Cisco", "BICSI", "ISACA", "PMI"],
    "correctAnswer": 1
  },
  {
    "id": 10,
    "question": "The 'Three-Tier' Data Center network architecture consists of:",
    "options": ["Core, Distribution, Access", "Spine, Leaf, Root", "Data, Voice, Video", "WAN, LAN, PAN"],
    "correctAnswer": 0
  },
  {
    "id": 11,
    "question": "Which type of fiber is best suited for long-distance transmission?",
    "options": ["Multimode (OM3)", "Multimode (OM4)", "Single-mode (OS2)", "Step-index Multimode"],
    "correctAnswer": 2
  },
  {
    "id": 12,
    "question": "The standard core diameter of a Single-mode fiber is approximately:",
    "options": ["9 microns", "50 microns", "62.5 microns", "100 microns"],
    "correctAnswer": 0
  },
  {
    "id": 13,
    "question": "Which device is used to measure the loss and identify break locations in a fiber cable?",
    "options": ["Multimeter", "OTDR (Optical Time-Domain Reflectometer)", "Oscilloscope", "Spectrum Analyzer"],
    "correctAnswer": 1
  },
  {
    "id": 14,
    "question": "Which connector type is often referred to as a 'Subscriber Connector'?",
    "options": ["LC", "ST", "SC", "FC"],
    "correctAnswer": 2
  },
  {
    "id": 15,
    "question": "What process is used to permanently join two fiber cores using heat?",
    "options": ["Mechanical splicing", "Fusion splicing", "Gluing", "Soldering"],
    "correctAnswer": 1
  },
  {
    "id": 16,
    "question": "What is the primary cause of signal weakening in optical fiber?",
    "options": ["Reflection", "Refraction", "Attenuation", "Dispersion"],
    "correctAnswer": 2
  },
  {
    "id": 17,
    "question": "An 'OFC Termination Plan' primarily details:",
    "options": ["The cost of the fiber", "The mapping of fiber strands to patch panel ports", "The speed of the laser", "The color of the outer jacket"],
    "correctAnswer": 1
  },
  {
    "id": 18,
    "question": "Which color jacket typically identifies Single-mode fiber?",
    "options": ["Orange", "Aqua", "Yellow", "Blue"],
    "correctAnswer": 2
  },
  {
    "id": 19,
    "question": "The loss of signal power when a connector is inserted into a link is called:",
    "options": ["Return Loss", "Insertion Loss", "Crosstalk", "Impedance"],
    "correctAnswer": 1
  },
  {
    "id": 20,
    "question": "OM4 fiber is a type of:",
    "options": ["Laser-optimized Multimode fiber", "Long-haul Single-mode fiber", "Plastic Optical Fiber", "High-voltage copper cable"],
    "correctAnswer": 0
  },
  {
    "id": 21,
    "question": "In CCTV, what does WDR stand for?",
    "options": ["Wide Dynamic Range", "Wireless Data Recording", "Web Digital Resolution", "Water Damage Resistance"],
    "correctAnswer": 0
  },
  {
    "id": 22,
    "question": "Which protocol allows video from different manufacturers' cameras to work with one NVR?",
    "options": ["ONVIF", "HTTP", "FTP", "SMTP"],
    "correctAnswer": 0
  },
  {
    "id": 23,
    "question": "What is the primary advantage of an IP Camera over an Analog Camera?",
    "options": ["Lower cost", "Higher resolution and PoE capability", "Needs more cabling", "Harder to install"],
    "correctAnswer": 1
  },
  {
    "id": 24,
    "question": "In Access Control, 'Biometrics' refers to:",
    "options": ["Using a plastic card", "Using a physical key", "Identification via physical traits (fingerprint, iris)", "Using a PIN code"],
    "correctAnswer": 2
  },
  {
    "id": 25,
    "question": "The term 'PTZ' in camera systems stands for:",
    "options": ["Point, Tilt, Zoom", "Pan, Tilt, Zoom", "Power, Time, Zone", "Picture, Total, Zero"],
    "correctAnswer": 1
  },
  {
    "id": 26,
    "question": "Which component of an Access Control system makes the decision to unlock a door?",
    "options": ["The Card Reader", "The Door Contact", "The Controller/Panel", "The Request-to-Exit (REX) sensor"],
    "correctAnswer": 2
  },
  {
    "id": 27,
    "question": "'Perimeter Surveillance' integration usually combines cameras with:",
    "options": ["Ground sensors and fence-mounted vibrations sensors", "Office printers", "Employee monitors", "Wireless routers"],
    "correctAnswer": 0
  },
  {
    "id": 28,
    "question": "What is 'LPR' technology used for in surveillance?",
    "options": ["Lighting Power Reset", "License Plate Recognition", "Low Picture Resolution", "Laser Perimeter Radius"],
    "correctAnswer": 1
  },
  {
    "id": 29,
    "question": "Which storage technology is purpose-built for 24/7 surveillance recording?",
    "options": ["SSD", "Surveillance-grade HDD (e.g., WD Purple/Skyhawk)", "SD Card", "Magnetic Tape"],
    "correctAnswer": 1
  },
  {
    "id": 30,
    "question": "What does 'Video Analytics' refer to?",
    "options": ["Repairing a broken camera", "Automated detection of events like 'line crossing' or 'object left behind'", "Cleaning the camera lens", "Selling video footage"],
    "correctAnswer": 1
  },
  {
    "id": 31,
    "question": "A 'Video Wall Controller' is responsible for:",
    "options": ["Powering the displays", "Managing and splitting the signal across multiple screens", "Recording the video", "Cooling the room"],
    "correctAnswer": 1
  },
  {
    "id": 32,
    "question": "Which interface is most common for high-definition video wall inputs?",
    "options": ["VGA", "HDMI/DisplayPort", "RCA", "S-Video"],
    "correctAnswer": 1
  },
  {
    "id": 33,
    "question": "The gap between the active screen areas of two adjacent monitors in a video wall is called:",
    "options": ["Margin", "Bezel", "Border", "Frame"],
    "correctAnswer": 1
  },
  {
    "id": 34,
    "question": "What is the main benefit of a 'Direct View LED' wall over an LCD video wall?",
    "options": ["Higher cost", "Seamless appearance (no bezels)", "Lower brightness", "Heavier weight"],
    "correctAnswer": 1
  },
  {
    "id": 35,
    "question": "In a projection system, 'Lumens' measures:",
    "options": ["The resolution", "The weight of the projector", "The brightness of the light output", "The lifespan of the bulb"],
    "correctAnswer": 2
  },
  {
    "id": 36,
    "question": "A 'Video Matrix Switcher' allows:",
    "options": ["Only one input to one output", "Any input to be routed to any output(s)", "Only digital to analog conversion", "Only voice signals to pass"],
    "correctAnswer": 1
  },
  {
    "id": 37,
    "question": "Aspect ratio 16:9 is commonly known as:",
    "options": ["Widescreen", "Square", "Portrait", "Vertical"],
    "correctAnswer": 0
  },
  {
    "id": 38,
    "question": "Which technology is used in 'High-End' projectors for superior color and contrast?",
    "options": ["CRT", "DLP or 3LCD", "VHS", "LED indicator"],
    "correctAnswer": 1
  },
  {
    "id": 39,
    "question": "Resolution 3840x2160 is also known as:",
    "options": ["Full HD", "720p", "4K UHD", "8K"],
    "correctAnswer": 2
  },
  {
    "id": 40,
    "question": "EDID (Extended Display Identification Data) helps a video processor to:",
    "options": ["Record the video", "Automatically detect the display's capabilities (resolution, refresh rate)", "Encrypt the signal", "Delete the signal"],
    "correctAnswer": 1
  },
  {
    "id": 41,
    "question": "What is the current entry-level Cisco networking certification?",
    "options": ["CCT", "CCNA", "CCNP", "CCIE"],
    "correctAnswer": 1
  },
  {
    "id": 42,
    "question": "HCNA/HCNP (now HCIA/HCIP) are certifications from which vendor?",
    "options": ["Cisco", "Juniper", "Huawei", "HP"],
    "correctAnswer": 2
  },
  {
    "id": 43,
    "question": "Which CCNP concentration exam focuses on Security?",
    "options": ["ENCOR", "SCOR", "DCCOR", "CLCOR"],
    "correctAnswer": 1
  },
  {
    "id": 44,
    "question": "The 'I' in HCIA stands for:",
    "options": ["International", "Intelligence", "Infrastructure", "Information"],
    "correctAnswer": 2
  },
  {
    "id": 45,
    "question": "Which protocol is used for secure shell access in network management?",
    "options": ["Telnet", "SSH", "HTTP", "FTP"],
    "correctAnswer": 1
  },
  {
    "id": 46,
    "question": "OSPF is categorized as a:",
    "options": ["Distance Vector Protocol", "Link State Protocol", "Path Vector Protocol", "Static Protocol"],
    "correctAnswer": 1
  },
  {
    "id": 47,
    "question": "Access Control Lists (ACLs) are primarily used for:",
    "options": ["Speeding up the network", "Traffic filtering and security", "Assigning IP addresses", "Compressing data"],
    "correctAnswer": 1
  },
  {
    "id": 48,
    "question": "What is a 'Next-Generation Firewall' (NGFW) capability that traditional firewalls lack?",
    "options": ["IP Filtering", "Deep Packet Inspection (DPI) and Intrusion Prevention (IPS)", "NAT", "Port Blocking"],
    "correctAnswer": 1
  },
  {
    "id": 49,
    "question": "In Cisco terminology, what is a 'VTP'?",
    "options": ["Voice Trunking Protocol", "VLAN Trunking Protocol", "Virtual Transport Path", "Video Transfer Protocol"],
    "correctAnswer": 1
  },
  {
    "id": 50,
    "question": "Which device provides wireless connectivity to users in an enterprise?",
    "options": ["Switch", "Wireless Access Point (WAP)", "Firewall", "Router"],
    "correctAnswer": 1
  },
  {
    "id": 51,
    "question": "In PMP, the 'Critical Path' represents:",
    "options": ["The most expensive tasks", "The shortest duration to complete the project", "The longest sequence of tasks that determines project duration", "The risk management plan"],
    "correctAnswer": 2
  },
  {
    "id": 52,
    "question": "ITIL (Information Technology Infrastructure Library) focuses on:",
    "options": ["Hardware manufacturing", "IT Service Management (ITSM)", "Writing code", "Legal auditing"],
    "correctAnswer": 1
  },
  {
    "id": 53,
    "question": "In Prince2, 'Project Board' is responsible for:",
    "options": ["Daily management", "High-level direction and decision making", "Writing the code", "Managing the staff canteen"],
    "correctAnswer": 1
  },
  {
    "id": 54,
    "question": "What does the 'S' in ITSMS stand for?",
    "options": ["Security", "Service", "System", "Standard"],
    "correctAnswer": 2
  },
  {
    "id": 55,
    "question": "A PMP 'Stakeholder' is:",
    "options": ["Only the project sponsor", "Anyone affected by or who can affect the project", "Only the project manager", "The competitor company"],
    "correctAnswer": 1
  },
  {
    "id": 56,
    "question": "In ITIL, 'Incidents' refer to:",
    "options": ["Planned updates", "Unplanned interruptions or quality reductions of a service", "A new project request", "A company party"],
    "correctAnswer": 1
  },
  {
    "id": 57,
    "question": "The 'Work Breakdown Structure' (WBS) in PMP is used to:",
    "options": ["Hire staff", "Decompose project work into smaller, manageable components", "Calculate the budget only", "Define the project's legal name"],
    "correctAnswer": 1
  },
  {
    "id": 58,
    "question": "Prince2 is a _____ project management methodology.",
    "options": ["Process-based", "Random", "Purely technical", "Software-only"],
    "correctAnswer": 0
  },
  {
    "id": 59,
    "question": "What is the main goal of 'Change Management' in ITIL?",
    "options": ["To stop all changes", "To ensure changes are recorded and risks are minimized", "To change the CEO", "To buy new computers"],
    "correctAnswer": 1
  },
  {
    "id": 60,
    "question": "CITM (Certified Information Technology Manager) focuses on:",
    "options": ["Only networking", "Bridging the gap between IT and business management", "Only database management", "Fiber optic splicing"],
    "correctAnswer": 1
  },
  {
    "id": 61,
    "question": "ISO 27001 is the international standard for:",
    "options": ["Quality Management", "Environmental Management", "Information Security Management Systems (ISMS)", "Occupational Health"],
    "correctAnswer": 2
  },
  {
    "id": 62,
    "question": "CISA stands for:",
    "options": ["Certified Information Security Associate", "Certified Information Systems Auditor", "Central IT Systems Authority", "Cyber Information Security Agent"],
    "correctAnswer": 1
  },
  {
    "id": 63,
    "question": "The 'CISM' certification is primarily aimed at:",
    "options": ["Junior programmers", "Information Security Managers", "Hardware technicians", "Sales representatives"],
    "correctAnswer": 1
  },
  {
    "id": 64,
    "question": "In an ISMS audit, 'Non-conformity' means:",
    "options": ["The auditor is happy", "Failure to fulfill a requirement of the ISO 27001 standard", "The company has too many servers", "Using Linux instead of Windows"],
    "correctAnswer": 1
  },
  {
    "id": 65,
    "question": "A 'Risk Assessment' in ISO 27001 involves:",
    "options": ["Buying insurance only", "Identifying, analyzing, and evaluating risks to information", "Hiring a security guard", "Changing all passwords once a year"],
    "correctAnswer": 1
  },
  {
    "id": 66,
    "question": "What is the 'Statement of Applicability' (SoA)?",
    "options": ["A list of all employees", "A document identifying which ISO 27001 controls are applied", "A financial report", "A marketing brochure"],
    "correctAnswer": 1
  },
  {
    "id": 67,
    "question": "The primary goal of a 'CISA' auditor is to:",
    "options": ["Fix the servers", "Provide assurance that IT systems are protected and controlled", "Design the network", "Increase company sales"],
    "correctAnswer": 1
  },
  {
    "id": 68,
    "question": "Which of the following is a 'Physical Security' control?",
    "options": ["Firewall", "Encryption", "Biometric Door Lock", "Password Policy"],
    "correctAnswer": 2
  },
  {
    "id": 69,
    "question": "In ISMS, 'Confidentiality' ensures that:",
    "options": ["Data is accurate", "Data is available when needed", "Data is accessible only to authorized individuals", "Data is deleted after use"],
    "correctAnswer": 2
  },
  {
    "id": 70,
    "question": "What does the 'A' in the PDCA cycle stand for?",
    "options": ["Audit", "Act", "Analyze", "Assess"],
    "correctAnswer": 1
  },
  {
    "id": 71,
    "question": "The standard color code for a T568B ethernet termination starts with:",
    "options": ["White-Green", "White-Orange", "Blue", "White-Brown"],
    "correctAnswer": 1
  },
  {
    "id": 72,
    "question": "What is 'Crosstalk' in copper cabling?",
    "options": ["A conversation on the phone", "Signal interference between adjacent wire pairs", "A broken wire", "High speed data transfer"],
    "correctAnswer": 1
  },
  {
    "id": 73,
    "question": "Category 6A (Cat6A) cable is designed to support speeds up to:",
    "options": ["100 Mbps", "1 Gbps", "10 Gbps", "40 Gbps"],
    "correctAnswer": 2
  },
  {
    "id": 74,
    "question": "A 'Patch Panel' is used to:",
    "options": ["Increase the speed of the network", "Provide a central point for managing cable connections", "Act as a firewall", "Connect to the internet directly"],
    "correctAnswer": 1
  },
  {
    "id": 75,
    "question": "What is the maximum length of a horizontal copper cable run (permanent link) allowed by TIA standards?",
    "options": ["50 meters", "90 meters", "100 meters", "150 meters"],
    "correctAnswer": 1
  },
  {
    "id": 76,
    "question": "'Plenum-rated' cable is used in:",
    "options": ["Underground ducts", "Air handling spaces for fire safety", "Outdoor environments", "High-temperature ovens"],
    "correctAnswer": 1
  },
  {
    "id": 77,
    "question": "What does 'PoE' stand for?",
    "options": ["Power over Ethernet", "Protocol of Encryption", "Point of Entry", "Path of Energy"],
    "correctAnswer": 0
  },
  {
    "id": 78,
    "question": "A 'Backbone' cable connects:",
    "options": ["A computer to a wall jack", "Two telecommunications rooms or buildings", "A mouse to a PC", "A monitor to a projector"],
    "correctAnswer": 1
  },
  {
    "id": 79,
    "question": "Which tool is used to attach wires to a 110-block?",
    "options": ["Crimping tool", "Punch-down tool", "Wire stripper", "Screwdriver"],
    "correctAnswer": 1
  },
  {
    "id": 80,
    "question": "STP (Shielded Twisted Pair) cable is used primarily to:",
    "options": ["Reduce cost", "Protect against Electromagnetic Interference (EMI)", "Make the cable more flexible", "Increase the cable length to 500m"],
    "correctAnswer": 1
  },
  {
    "id": 81,
    "question": "Which certification focus is higher: CDCP or CDCS?",
    "options": ["CDCP", "CDCS", "They are the same", "Neither exists"],
    "correctAnswer": 1
  },
  {
    "id": 82,
    "question": "In a Data Center, 'UPS' stands for:",
    "options": ["Universal Power Supply", "Uninterruptible Power Supply", "Unit Power System", "Utility Power Source"],
    "correctAnswer": 1
  },
  {
    "id": 83,
    "question": "'Intercom' systems fall under which ICT category?",
    "options": ["Data", "Voice", "Power", "Cooling"],
    "correctAnswer": 1
  },
  {
    "id": 84,
    "question": "A 'NVR' is used with which type of cameras?",
    "options": ["Analog", "IP Cameras", "Only PTZ", "Only Thermal"],
    "correctAnswer": 1
  },
  {
    "id": 85,
    "question": "What is the purpose of a 'Firewall' in a Data Center?",
    "options": ["To stop physical fire", "To monitor and control incoming/outgoing network traffic", "To increase server speed", "To backup data"],
    "correctAnswer": 1
  },
  {
    "id": 86,
    "question": "In fiber optics, 'Dark Fiber' refers to:",
    "options": ["Fiber that is broken", "Fiber that is installed but not currently in use (unlit)", "Black colored fiber", "Fiber used at night"],
    "correctAnswer": 1
  },
  {
    "id": 87,
    "question": "Which standard is used for Wireless LAN (Wi-Fi)?",
    "options": ["IEEE 802.1", "IEEE 802.3", "IEEE 802.11", "IEEE 802.15"],
    "correctAnswer": 2
  },
  {
    "id": 88,
    "question": "A 'Smart Card' used in access control contains:",
    "options": ["A battery", "An integrated circuit (chip)", "A small motor", "A paper map"],
    "correctAnswer": 1
  },
  {
    "id": 89,
    "question": "The term 'Infrastructure as a Service' (IaaS) refers to:",
    "options": ["Building a physical road", "Cloud-based virtualized computing resources", "Hiring a janitor", "Selling routers"],
    "correctAnswer": 1
  },
  {
    "id": 90,
    "question": "'Business Continuity Planning' (BCP) is most closely related to:",
    "options": ["Marketing", "Ensuring operations continue during and after a disaster", "Changing the company logo", "Hiring new interns"],
    "correctAnswer": 1
  },
  {
    "id": 91,
    "question": "What is the standard port for HTTP?",
    "options": ["21", "80", "443", "23"],
    "correctAnswer": 1
  },
  {
    "id": 92,
    "question": "Which certification validates skills in managing IT projects?",
    "options": ["CCNA", "PMP", "CDCP", "RCDD"],
    "correctAnswer": 1
  },
  {
    "id": 93,
    "question": "In a Video Wall, '4K' refers to:",
    "options": ["The weight", "The horizontal resolution (approx. 4000 pixels)", "The price", "The number of screens"],
    "correctAnswer": 1
  },
  {
    "id": 94,
    "question": "The 'Core' layer of a network is designed for:",
    "options": ["Connecting users", "High-speed switching and reliability (the backbone)", "Connecting to printers", "Managing IP addresses"],
    "correctAnswer": 1
  },
  {
    "id": 95,
    "question": "'Lead Auditor' certification (ISO 27001) qualifies you to:",
    "options": ["Repair servers", "Lead a team to audit an ISMS for compliance", "Write software", "Sell insurance"],
    "correctAnswer": 1
  },
  {
    "id": 96,
    "question": "'Attenuation' in OFC is measured in:",
    "options": ["Volts", "Ohms", "Decibels (dB)", "Watts"],
    "correctAnswer": 2
  },
  {
    "id": 97,
    "question": "Which type of cable is least affected by interference?",
    "options": ["Cat5e", "Cat6", "Fiber Optic", "Coaxial"],
    "correctAnswer": 2
  },
  {
    "id": 98,
    "question": "In PMP, what is 'Scope Creep'?",
    "options": ["Cleaning the office", "Unauthorized expansion of the project scope", "A bug in the software", "The project finishing early"],
    "correctAnswer": 1
  },
  {
    "id": 99,
    "question": "Which organization issues the CISM certification?",
    "options": ["Cisco", "ISACA", "PMI", "Microsoft"],
    "correctAnswer": 1
  },
  {
    "id": 100,
    "question": "The 'Data Link' layer (Layer 2) uses which address?",
    "options": ["IP Address", "MAC Address", "Email Address", "Postal Address"],
    "correctAnswer": 1
  }
];