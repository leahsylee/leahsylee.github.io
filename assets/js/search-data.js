// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "projects-assistive-devices-for-one-handed-use",
          title: 'Assistive Devices for One-Handed Use',
          description: "Designed and prototyped three single-print assistive devices with the Illinois Assistive Technology Program. Redesigned loading, retention and release mechanisms so users could set up and operate each device with one hand.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/assistive_tech/";
            },},{id: "projects-mobile-climbing-robot-for-automated-surface-inspection",
          title: 'Mobile Climbing Robot for Automated Surface Inspection',
          description: "Developing a climbing robot to extend tactile inspection beyond the reach of a fixed robot arm. Vacuum valves and guide rails keep the suction cups sealed, while a compression-spring suspension holds the sensor against the surface.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/climbing_robot/";
            },},{id: "projects-foellinger-auditorium-event-and-lobby-staff",
          title: 'Foellinger Auditorium — Event and Lobby Staff',
          description: "Operated audiovisual systems and coordinated venue setup and audience access for lectures, exams, and performances with 1,300+ attendees at UIUC.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/foellinger/";
            },},{id: "projects-gelsphere-omnidirectional-rolling-tactile-sensor",
          title: 'GelSphere — Omnidirectional Rolling Tactile Sensor',
          description: "Developed a vision-based tactile sensor for continuous 3D surface reconstruction and normal force estimation. A magnetically suspended base supports battery-powered imaging and Wi-Fi streaming. Mean absolute errors reached 1.07 mm in feature spacing and 0.44 N in normal force.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gelsight_sensor/";
            },},{id: "projects-lg-production-engineering-research-institute-mechanical-r-amp-d-intern",
          title: 'LG Production Engineering Research Institute — Mechanical R&amp;amp;D Intern',
          description: "Designed and conducted experiments to evaluate force stability and pressure distribution in manufacturing equipment. Follow-up testing isolated the effects of friction and measurement noise. The revised configuration reduced pressure nonuniformity from 30% to 2.45%.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lg/";
            },},{id: "projects-cnc-tool-wear-prediction-from-machining-signals",
          title: 'CNC Tool Wear Prediction from Machining Signals',
          description: "Developed a PyTorch regression model to estimate cutting tool flank wear from force and torque measurements. Extracted 40 features per window from 10 kHz signals across 67 machining cycles. The model achieved R² = 0.525 on 14 held-out cycles.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smart_tool_wear/";
            },},{id: "projects-somansa-research-intern",
          title: 'Somansa — Research Intern',
          description: "Built a Python document processing pipeline and a retrieval-augmented question answering system for technical manuals. Compared language models, embedding models and document segmentation strategies against reference answers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/somansa/";
            },},{id: "projects-arachnobot-four-bar-walking-mechanism",
          title: 'ArachnoBot — Four-Bar Walking Mechanism',
          description: "Designed and fabricated a walking robot that converts continuous motor rotation into a repeatable gait through four-bar linkages. Demonstrated to more than 1,000 visitors at UIUC Engineering Open House. Awarded 1st Place in Distinguished Robotics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/spider_robot/";
            },},{id: "projects-tesla-optimus-technical-program-manager-intern",
          title: 'Tesla Optimus — Technical Program Manager Intern',
          description: "Conducted 56 production trials and led failure investigations with interdisciplinary teams. Built a trial tracking tool that reduced manual actions from 63 to 15 in a ten-record simulation. The team adopted it for routine reviews.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/tesla/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%65%61%68%6C%65%65%32@%69%6C%6C%69%6E%6F%69%73.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/leahsylee", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/leahsylee", "_blank");
        },
      },];
