export const navItems = [
  { label: "Home", path: "/", icon: "⌂" },
  { label: "Who we are", path: "/who-we-are/", icon: "◉" },
  { label: "What we do", path: "/what-we-do/", icon: "▦", children: [
    { label: "Tech Ecosystems", path: "/what-we-do/tech-ecosystems/" },
    { label: "Tech Skills", path: "/what-we-do/tech-skills/" },
    { label: "Tech Start-ups", path: "/what-we-do/tech-start-ups/" },
    { label: "Tech Solutions", path: "/what-we-do/tech-solutions/" }
  ]},
  { label: "Partners", path: "/partners/", icon: "◇" },
  { label: "News", path: "/news/", icon: "▤" },
  { label: "Resources", path: "/resources/", icon: "▧" },
  { label: "Contact", path: "/contact/", icon: "↗" }
];

export const stats = [
  ["R50m","GDP contribution"],["5,000","young people impacted"],["150+","events delivered"],
  ["6","custom digital solutions"],["8,000+","digital solution users"],["4★","average rating"],
  ["500","developers trained"],["100%","Black, youth & South African developers"],
  ["45%","female developers"],["200","start-ups supported"],["500+","jobs created"],["R150m+","funds raised"]
];

export const pillars = [
  { title:"Tech Ecosystems", icon:"◈", path:"/what-we-do/tech-ecosystems/", desc:"Events, training, workshops and bootcamps that connect people and strengthen local innovation ecosystems.", tag:"Connect & activate" },
  { title:"Tech Skills", icon:"⌘", path:"/what-we-do/tech-skills/", desc:"Developing technology talent and preparing young people for meaningful participation in the digital economy.", tag:"Learn & build" },
  { title:"Tech Start-ups", icon:"↗", path:"/what-we-do/tech-start-ups/", desc:"Helping early-stage technology businesses validate, develop and grow products and ventures.", tag:"Launch & grow" },
  { title:"Tech Solutions", icon:"⌬", path:"/what-we-do/tech-solutions/", desc:"Co-creating digital solutions that respond to real social and economic challenges.", tag:"Solve & scale" }
];

export const team = [
 ["Antoinette Crafford","Executive HR Consultant"],
 ["Dlozi Mthethwa","KZN Provincial Lead"],
 ["Gugu Nkosi","Project Manager"],
 ["Ivan Johnson","Digital Skills Facilitator"],
 ["Kabelo Gaotlhaelwe","Digital Skills Facilitator"],
 ["Mahlatse Serathi","Digital Skills Facilitator"],
 ["Melvin Musehani","Technical Lead","Melvin is a self-taught developer with over 10 years’ experience. He has developed digital solutions for the Presidency of South Africa, Takealot, the Agricultural Research Council and corporate and SME clients. He also provides technical advisory support to mLab programmes."],
 ["Mmapula Lesailane","Limpopo Provincial Lead","Mmapula is a scientist-turned-entrepreneur and self-taught graphic designer. She is passionate about innovation, mentorship and creating opportunities that empower people and communities."],
 ["Nicki Koorbanally","CEO","Nicki is passionate about technology innovation and enabling entrepreneurs to convert intellectual property into viable products and services. Her work is driven by building competitive enterprises, creating jobs and strengthening the South African economy."],
 ["Nyasha Mate","Programme Manager","Nyasha has over seven years’ experience building impactful ecosystems and managing programmes for leading corporate partners in South Africa. She is passionate about tech innovation, SMME growth and youth skills development."],
 ["Palesa Antony","Digital Ecosystems Lead"],
 ["Phindile Mchunu","Operations Manager"],
 ["Refilwe Mokgothu","Digital Systems Administrator"],
 ["Sabelo Gumede","Digital Skills Facilitator"],
 ["Sina Legong","Head of Regional Innovation & Partnerships"],
 ["Sizwe Masemola","Digital Skills Facilitator"],
 ["Tendai Mazhude","COO"],
 ["Veronica Mahlangu","Skills Accelerator Coordinator"],
 ["Vukona Mnisi","Digital Skills Facilitator"],
 ["Vuyo Kumalo","Northern Cape Provincial Lead"],
 ["Zack Tinga","Skills Facilitator / Quality Assurance"],
 ["Zukanye Madakana","Digital Marketing & Brand Coordinator"]
].map(([name,role,bio])=>({name,role,bio:bio||"Biography to be added when the approved staff profile is supplied."}));

export const articles = [
 {title:"mLab CEO Joins Presidential AI & Technology Mission to Silicon Valley",date:"19 November 2026",slug:"mlab-ceo-joins-presidential-ai-and-technology-mission-to-silicon-valley",category:"Innovation",excerpt:"mLab CEO Nicoli Koorbanally joins President Cyril Ramaphosa’s high-level delegation to explore AI, international collaboration and opportunities for South Africa’s digital economy.",body:"South Africa’s digital innovation ambitions are taking centre stage in Silicon Valley, with mLab CEO Nicoli Koorbanally joining President Cyril Ramaphosa’s high-level delegation to the United States of America from 15 to 21 November 2026. The mission brings together leaders from government, research institutions, industry and the innovation ecosystem to explore advances in Artificial Intelligence, strengthen international collaboration and identify opportunities for South Africa’s AI economy. For mLab, the visit is an opportunity to connect South African innovation and talent with a leading global technology ecosystem and translate international learning into opportunities for young people, start-ups, small enterprises and vulnerable communities. The mission reinforces the importance of contextual, globally competitive digital skills and enterprise development, ethical AI and inclusive partnerships. mLab remains committed to advancing skills in 4IR technologies and democratising digital entrepreneurship so South Africa can become a producer of technology and AI, not only a consumer.",author:"Zukanye Madakana",source:"https://mlab.co.za/news/mlab-ceo-joins-presidential-ai-and-technology-mission-to-silicon-valley/"},
 {title:"mLab Heads Back to AI Expo Africa",date:"22 October 2026",slug:"mlab-heads-back-to-ai-expo-africa",category:"Events",excerpt:"mLab returns to AI Expo Africa to connect with entrepreneurs, business leaders and the wider technology ecosystem.",body:"The original article body is being migrated from the official mLab publication. The verified listing confirms the publication date and event announcement; the complete article will be inserted when its full source text is captured.",source:"https://mlab.co.za/news/"},
 {title:"Meet the mLab CodeTribe Graduates Who Built the Northern Cape’s InvestSA One Stop Shop Website",date:"15 October 2026",slug:"codetribe-graduates-built-northern-cape-investsa-one-stop-shop",category:"Success stories",excerpt:"Four CodeTribe graduates used their software development skills to build a provincial digital platform supporting investment promotion.",body:"The original article body is being migrated from the official mLab publication. The verified listing confirms the date, graduate team and purpose of the platform; the complete article will be inserted when its full source text is captured.",source:"https://mlab.co.za/news/"},
 {title:"mLab Opens Applications for a New Digital Enterprise Accelerator Programme",date:"15 June 2026",slug:"mlab-opens-applications-digital-enterprise-accelerator",category:"Opportunities",excerpt:"Applications opened for the mLab Digital Enterprise Accelerator (mDEA) 2026, supporting early-stage enterprises.",body:"Historical call for applications. The complete application details and deadlines must be reproduced from the original call before this article is published as a full application notice.",source:"https://mlab.co.za/news/"},
 {title:"Northern Cape Call for Innovators Now Open",date:"4 March 2026",slug:"northern-cape-call-for-innovators",category:"Opportunities",excerpt:"A call inviting innovators in the Northern Cape to participate in an mLab opportunity.",body:"Historical call for innovators. Full eligibility, application instructions and closing dates are awaiting the original article text.",source:"https://mlab.co.za/news/"},
 {title:"Two CodeTribe Graduates Join The Startup Legal",date:"27 February 2026",slug:"two-codetribe-graduates-join-the-startup-legal",category:"Success stories",excerpt:"A graduate success story highlighting pathways from software development training into the technology industry.",body:"The complete original article text is awaiting migration.",source:"https://mlab.co.za/news/"},
 {title:"We Are Hiring a Programme Manager: Digital Skills and Enterprise Development",date:"28 January 2026",slug:"hiring-programme-manager-digital-skills-enterprise-development",category:"Careers",excerpt:"A historical recruitment notice for a programme management role.",body:"Historical vacancy notice. The complete job description, requirements, application instructions and closing date are awaiting the original article text.",source:"https://mlab.co.za/news/"},
 {title:"Call for Applications: Appointment of an Assessor and Moderator for the CodeTribe QCTO Programme",date:"31 October 2025",slug:"assessor-moderator-codetribe-qcto-programme",category:"Opportunities",excerpt:"mLab invited applications from suitably qualified assessors and moderators for its CodeTribe QCTO programme.",body:"Developing digital talent, innovative technology and successful entrepreneurs are central to Africa’s sustainable future. mLab supports young innovators, founders, next-generation coders and digital creatives with skills, resources and mentorship. As part of its Skills Acceleration efforts, mLab runs CodeTribe Academy, a coding and software development programme designed to develop job-ready digital talent through practical training, mentorship and real-world project exposure. Full role requirements and application instructions must be checked against the original notice before reuse.",source:"https://mlab.co.za/news/call-for-applications-appointment-of-an-assessor-and-moderator-for-the-codetribe-qcto-programme/"},
 {title:"Call for Digital and Green Innovations",date:"24 October 2025",slug:"call-for-digital-and-green-innovations",category:"Opportunities",excerpt:"A call focused on digital and green innovation opportunities.",body:"The complete original article text, eligibility criteria and application instructions are awaiting migration.",source:"https://mlab.co.za/news/"}
];

export const projects = [
 ["MAFATS","A platform offering livestock feed, veterinary services and security services, helping farmers reduce transportation costs and supporting food security."],
 ["ARC HUB","An Agricultural Research Council platform supporting farmers, experts and agricultural advisors."],
 ["mPowa","A mobile application for South African youth providing location-based information about employment, education and entrepreneurship services."],
 ["Farmru","An Agri-Tech provider of affordable hardware, software and applications for smallholder farmers, supporting rural development, food security, nutrition and sustainable agriculture."],
 ["miniSASS","A river-health monitoring tool that measures water quality using aquatic macro-invertebrates."]
].map(([name,description])=>({name,description}));

export const locations = [
 {region:"Gauteng",city:"Tshwane",description:"A partnership between mLab, The Innovation Hub and the Department of Science and Innovation. The first mLab in South Africa launched here in 2012.",address:"U8, Enterprise Building, The Innovation Hub, Mark Shuttleworth Street, Tshwane, Pretoria, South Africa, 0087",map:"https://www.google.com/maps/search/?api=1&query=The+Innovation+Hub+Pretoria"},
 {region:"Limpopo",city:"Polokwane",description:"A partnership between mLab, Limpopo Connexion and the Department of Science and Innovation.",map:"https://www.google.com/maps/search/?api=1&query=Limpopo+Connexion+Polokwane"},
 {region:"Northern Cape",city:"Galeshewe",description:"A partnership between mLab, the Northern Cape Department of Economic Development and Tourism, Sol Plaatje Municipality, Northern Cape Community Education College and the Department of Science and Innovation.",map:"https://www.google.com/maps/search/?api=1&query=Galeshewe+Kimberley"}
];
