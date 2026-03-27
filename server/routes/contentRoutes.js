import express from 'express';
import Content from '../models/Content.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/content
// @desc    Get all portfolio content
router.get('/', async (req, res) => {
  try {
    const content = await Content.find({});

    // Convert array to an object map for easy frontend access
    const contentMap = content.reduce((acc, current) => {
      acc[current.section] = current.data;
      return acc;
    }, {});

    // Fallback default data for sections that may not exist in DB yet
    const defaultData = {
      hero: contentMap.hero || {
        title: "Hello,",
        name: "I'm Atirek",
        subtitle: "A MERN stack developer",
        description: "A passionate and driven Web developer enthusiast looking to launch my career through meaningful internships and job opportunities. With a good knowledge in tech, I am eager to contribute to innovative projects and collaborate with dynamic teams.",
        github: "https://github.com/Atirek-Srivastava",
        linkedin: "https://www.linkedin.com/in/atirek-srivastava-586151217/",
        resume: "https://drive.google.com/file/d/1f_m3eCoyZ4fVBptox39Demh54zlDvRWL/view?usp=sharing"
      },
      about: contentMap.about || {
        title: "About me",
        paragraphs: [
          `I am Atirek Srivastava, a Bachelor of Technology (B.Tech) graduate in Electronics Engineering from Rajkiya Engineering College, Sonbhadra. I have a strong interest in building modern web applications and have developed solid expertise in frontend technologies, particularly React.js.
        Alongside this, I have expanded my skill set in full-stack development using the MERN stack (MongoDB, Express.js, React, and Node.js). I am also exploring modern development trends by working with automation tools like n8n and integrating AI-based solutions into projects to build smarter and more efficient applications.
        Beyond technical work, I actively contribute to society through my involvement with the organization Umeed, where I teach underprivileged students in rural areas and support their educational growth.
        I am passionate about continuous learning, problem-solving, and leveraging technology to build impactful solutions. Having completed my B.Tech, I am now seeking opportunities where I can apply my skills, grow as a developer, and contribute meaningfully to innovative projects.`
        ],
        skills: [
          { name: "React Js", width: "70%" },
          { name: "Node Js", width: "60%" },
          { name: "JavaScript", width: "75%" },
          { name: "HTML & CSS", width: "80%" },
          { name: "MongoDB", width: "50%" },
          { name: "GSAP", width: "50%" },
          { name: "C++", width: "70%" },
          { name: "C", width: "50%" }
        ],
        achievements: [
          { value: "10000+", label: "Lines of Code", desc: "C, C++, HTML, CSS, JS" },
          { value: "5000+", label: "Lines of Code", desc: "React.js, Node.js" },
          { value: "Familiar", label: "Technologies", desc: "GSAP, Tailwind, GIT, GITHUB" }
        ]
      },
      projects: contentMap.projects || [
        { w_no: 1, w_name: "Amazon Clone UI", w_img: "project_1", w_link: "https://atirek-srivastava.github.io/Amazon-clone-/" },
        { w_no: 2, w_name: "Tic-Tac-Toe Game JavaScript", w_img: "project_2", w_link: "https://atirek-srivastava.github.io/Tic-Tac-Toe-Game/" },
        { w_no: 3, w_name: "Food Delivery App (BiteFleet)", w_img: "project_3", w_link: "https://bitefleet.netlify.app/" },
        { w_no: 4, w_name: "Quiz Application", w_img: "project_4", w_link: "#" },
        { w_no: 5, w_name: "Netflix Clone", w_img: "project_5", w_link: "https://netflix-clone-bfe30.web.app/" },
        { w_no: 6, w_name: "Personal Portfolio", w_img: "project_6", w_link: "https://atirek-portfolio.netlify.app/" }
      ],
      experience: contentMap.experience || [
        { s_no: "01", s_name: "SKILLRAACE", s_desc: "Experienced as a Web Developer Intern, working with HTML, CSS, and JS to build and optimize web applications.", s_ex: "~ April-May (2024)" },
        { s_no: "02", s_name: "WebDuality Technologies Pvt. Ltd.", s_desc: "Experienced as a Software Developer Intern, working with the MERN stack to build and optimize web applications.", s_ex: "~ May-Sept (2024)" },
        { s_no: "03", s_name: "Banaras Locomotive Works", s_desc: "Completed industrial training at BLW, gaining knowledge in TAS, MAS, LAS, COLONY SCADA, and MA-I systems.", s_ex: "~ July-Aug (2024)" }
      ],
      education: contentMap.education || [
        { s_no: "01", s_name: "Class-X", s_desc: "Rani Revati Devi SVN Inter College Prayagraj UP - 85.6%" },
        { s_no: "02", s_name: "Class-XII", s_desc: "SGKB Inter College Prayagraj UP - 81.2%" },
        { s_no: "03", s_name: "B.Tech (Electronics Engineering)", s_desc: "I'm pursuing B.Tech in Electronics Engineering at Rajkiya Engineering College Sonbhadra" }
      ],
      contact: contentMap.contact || {
        title: "Get in touch",
        subtitle: "Let's talk",
        description: "I am excited about the possibility of joining a forward-thinking team where I can grow both personally and professionally. Please explore my portfolio to learn more about my work and achievements. Let's discuss how I can contribute to your organization's success.",
        email: "atirek2109@gmail.com",
        phone: "+91-9315164281",
        location: "Prayagraj Uttar Pradesh"
      }
    };

    res.json(defaultData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/content/:section
// @desc    Update specific section content
router.put('/:section', protect, async (req, res) => {
  try {
    const { section } = req.params;
    const { data } = req.body;

    const updatedContent = await Content.findOneAndUpdate(
      { section: section },
      { data: data },
      { new: true, upsert: true }
    );
    res.json(updatedContent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
