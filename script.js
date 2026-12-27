// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // offset for fixed navbar
                behavior: 'smooth'
            });
            
            // Update active state
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Premium Scroll Animation (Staggered Butter Reveal)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// Pre-hide cards before screen loads to prevent flashing
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(container => {
        const cards = container.querySelectorAll('.designer-card, .card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px) scale(0.96)';
            card.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.willChange = 'transform, opacity';
        });
    });
});

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Stagger reveal child cards inside the section
            const cards = entry.target.querySelectorAll('.designer-card, .card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, index * 120); // 120ms elegant staggered gap
            });
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Highlight active section using modern IntersectionObserver (prevents layout thrashing/lag on scroll)
const navObserverOptions = {
    root: null,
    rootMargin: '-40% 0px -40% 0px', // trigger when section is in the middle 20% of viewport
    threshold: 0
};

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
                document.querySelectorAll('.nav-links a').forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === `#${id}`) {
                        a.classList.add('active');
                    }
                });
            }
        }
    });
}, navObserverOptions);

document.querySelectorAll('section, header').forEach(section => {
    if (section.getAttribute('id')) {
        navObserver.observe(section);
    }
});

// Floating Back to Top Button visibility (throttled using requestAnimationFrame for 60fps scrolling)
const backToTopBtn = document.getElementById('back-to-top');
let isBackToTopScrolling = false;

window.addEventListener('scroll', () => {
    if (!isBackToTopScrolling) {
        window.requestAnimationFrame(() => {
            if (window.scrollY > 300) {
                if (backToTopBtn) backToTopBtn.style.display = 'flex';
            } else {
                if (backToTopBtn) backToTopBtn.style.display = 'none';
            }
            isBackToTopScrolling = false;
        });
        isBackToTopScrolling = true;
    }
});

// Dynamic Typing Animation for Hero Subtitle
const typingText = document.getElementById('typing-text');
const phrases = [
    "Rupali Bhaskar Harde 👩‍🏫",
    "an M.Sc. Mathematician 📐",
    "a B.Ed. Educator 🏫",
    "an Inspiring Teacher 🌟"
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;

function type() {
    if (!typingText) return;
    const currentPhrase = phrases[phraseIdx];
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIdx + 1);
        charIdx++;
    }

    let typeSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && charIdx === currentPhrase.length) {
        typeSpeed = 1800; // Elegant pause when phrase is complete
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typeSpeed = 400; // Small breath before starting to type next phrase
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    if (typingText) {
        setTimeout(type, 1200); // Delayed start for high-end feel
    }
});

// ==========================================================================
// B.Ed. Projects Document Viewer Logic
// ==========================================================================

const projectsData = {
    project_101: {
        title: "१०१ बाल्यअवस्था व विकास",
        subtitle: "Childhood & Development",
        folder: "project_101",
        totalPages: 10,
        pdf: "101 बाल्यअवस्था व विकास.pdf",
        curriculum: {
            objectives: [
                "विकास आणि वाढ यांमधील फरक समजून घेणे. (Understand difference between growth and development.)",
                "बाल्यावस्था आणि कुमारवस्थेतील शारीरिक, सामाजिक, मानसिक व भावनिक वैशिष्ट्ये समजून घेणे. (Understand characteristics of childhood and adolescence stages.)",
                "विकास प्रक्रियेवर प्रभाव पाडणारे घटक आणि कौटुंबिक व सामाजिक पर्यावरणाची भूमिका अभ्यासणे. (Study factors affecting development and the role of family and social environments.)"
            ],
            topics: [
                "वाढ व विकास संकल्पना आणि सिद्धांत (Concepts and Principles of Growth and Development)",
                "बालपणाचे टप्पे व विविध विकास पैलू (Stages of Childhood and Development Aspects)",
                "कुमारवस्थेतील आव्हाने आणि शिक्षकाची भूमिका (Adolescence: Challenges and Teacher's Role)",
                "पियाजे आणि कोहलबर्गचे सिद्धांत (Piaget & Kohlberg's Theories of Development)"
            ],
            practicals: [
                "विशिष्ट वयाच्या बालकाच्या विविध विकासात्मक पैलूंचे निरीक्षण करणे व अहवाल लिहीणे. (Observing developmental aspects of a child and writing a report.)",
                "कुमारवस्थेतील मुलांच्या समस्या जाणून घेण्यासाठी मुलाखत तंत्राचा वापर. (Using interview technique to understand adolescence problems.)"
            ],
            highlight: "विद्यार्थ्यांच्या मानसिक आणि भावनिक बदलांना अचूक समजून घेऊन त्यानुसार सकारात्मक अध्यापन करण्यास हा विषय शिक्षकाला सक्षम करतो. (Enables teachers to understand students' mental and emotional changes for effective positive instruction.)"
        }
    },
    project_102: {
        title: "१०२ समकालीन भारतीय शिक्षण लिंगभाव आणि समाज",
        subtitle: "Contemporary Education",
        folder: "project_102",
        totalPages: 11,
        pdf: "102 समकालीन भारतीय शिक्षण लिंगभाव आणि समाज.pdf",
        curriculum: {
            objectives: [
                "भारतीय शिक्षण व्यवस्थेचा ऐतिहासिक आणि समकालीन संदर्भ समजून घेणे. (Understand the historical and contemporary context of Indian education.)",
                "शिक्षणाशी संबंधित घटनात्मक तरतुदी आणि मानवाधिकार अभ्यासणे. (Study constitutional provisions and human rights related to education.)",
                "लिंगभाव, जात आणि सामाजिक विषमता या विषयी संवेदनशीलता विकसित करणे. (Develop sensitivity towards gender, caste, and social inequalities.)"
            ],
            topics: [
                "स्वातंत्र्यपूर्व व स्वांतत्र्योत्तर काळातील भारतीय शिक्षण (Pre and Post Independence Indian Education)",
                "शिक्षणाचा हक्क (RTE २००९) आणि घटनात्मक मूल्ये (Right to Education & Constitutional Values)",
                "लिंगभाव समानता आणि शाळा सहसंबंध (Gender Equality and School Relations)",
                "सामाजिक विविधता आणि सर्वसमावेशक शिक्षण (Social Diversity and Inclusive Education)"
            ],
            practicals: [
                "शालेय पाठ्यपुस्तकांमधील लिंगभाव प्रतिनिधित्वाचे चिकित्सक विश्लेषण. (Critical analysis of gender representation in school textbooks.)",
                "वंचित घटकातील विद्यार्थ्यांच्या शैक्षणिक समस्यांविषयी गृहभेटीचा अहवाल. (Home visit report on educational issues of underprivileged students.)"
            ],
            highlight: "समाजात समानता, लोकशाही मूल्ये आणि सामाजिक न्याय प्रस्थापित करण्यासाठी शिक्षकाची नैतिक भूमिका स्पष्ट करतो. (Clarifies the moral role of teachers in establishing equality, democratic values, and social justice.)"
        }
    },
    project_103: {
        title: "१०३ शालेय शिस्त आणि विषयाचे आकलन",
        subtitle: "Discipline & Understanding",
        folder: "project_103",
        totalPages: 18,
        pdf: "103 शालेय शिस्त आणि विषयाचे आकलन.pdf",
        curriculum: {
            objectives: [
                "ज्ञान आणि विद्याशाखांची संरचना व विकास समजून घेणे. (Understand the structure and development of knowledge and academic disciplines.)",
                "शालेय अभ्यासक्रम आणि विषयांचे महत्त्व चिकित्सकपणे अभ्यासणे. (Critically study the importance of school curriculum and subjects.)",
                "अभ्यासक्रम निवडीमागील निकष आणि अध्यापनशास्त्रीय गरज समजून घेणे. (Understand criteria for curriculum design and pedagogical needs.)"
            ],
            topics: [
                "ज्ञान आणि विद्याशाखा: संकल्पना व वर्गीकरण (Knowledge and Disciplines: Concept & Classification)",
                "शालेय अभ्यासक्रम रचना व सिद्धांत (School Curriculum: Design & Theory)",
                "शालेय विषयांचे परस्परसंबंध (Interdisciplinary Approach in School Subjects)",
                "विद्याशाखांचा उदय आणि सामाजिक संदर्भ (Emergence of Disciplines and Social Context)"
            ],
            practicals: [
                "कोणत्याही एका शालेय विषयाच्या अभ्यासक्रमाचे विश्लेषण व चिकित्सक पुनरावलोकन. (Critical analysis and review of any school subject curriculum.)",
                "माध्यमिक स्तरावरील अभ्यासक्रमात आंतरविद्याशाखीय घटकांचा शोध घेणे. (Identifying interdisciplinary elements in secondary curriculum.)"
            ],
            highlight: "शिक्षकाला विषयांच्या मर्यादांच्या पलीकडे जाऊन सखोल ज्ञानरचनावादी पद्धतीने अध्यापन करण्याचे मार्गदर्शन मिळते. (Guides teachers to move beyond subject boundaries and instruct with constructivist pedagogy.)"
        }
    },
    project_104: {
        title: "१०४ शालेय विषयाचे अध्यापनशास्त्र",
        subtitle: "Pedagogy of School Subject",
        folder: "project_104",
        totalPages: 17,
        pdf: "104 शालेय विषयाचे अध्यापनशास्त्र.pdf",
        curriculum: {
            objectives: [
                "गणिताचे स्वरूप, महत्त्व आणि इतिहास समजून घेणे. (Understand the nature, scope, and history of Mathematics.)",
                "गणिताच्या विविध अध्यापन पद्धती व तंत्रे आत्मसात करणे. (Master various methods and techniques of teaching Mathematics.)",
                "गणिताचे पाठनियोजन व मूल्यमापनाचे तंत्र विकसित करणे. (Develop lesson planning and evaluation techniques for Mathematics.)"
            ],
            topics: [
                "गणिताचे स्वरूप व मूल्ये (Nature and Values of Mathematics)",
                "अध्यापन पद्धती: आगमन-निगमन, पृथक्करण-संश्लेषण, प्रकल्प (Methods: Inductive-Deductive, Analytic-Synthetic, Project)",
                "पाठनियोजन, घटक नियोजन व वार्षिक नियोजन (Lesson, Unit, and Annual Planning)",
                "गणितातील शैक्षणिक साधने आणि आधुनिक मूल्यमापन (Instructional Aids and Modern Evaluation)"
            ],
            practicals: [
                "गणितातील विविध उपकरणांवर आधारित ५ पाठांचे सविस्तर नियोजन तयार करणे. (Detailed planning of 5 lesson plans based on math equipment.)",
                "गणितीय मनोरंजक खेळ आणि कोडी यांवर आधारित एक उपक्रम अहवाल तयार करणे. (Designing activity report based on math games and puzzles.)"
            ],
            highlight: "गणितासारखा कठीण विषय सोपा, रंजक आणि दैनंदिन जीवनाशी जोडून कृतीशील पद्धतीने कसा शिकवावा हे शिकवतो. (Teaches how to make abstract math concrete, fun, and linked to daily life through activity-based learning.)"
        }
    },
    project_105: {
        title: "१०५ मायक्रो टीचिंग इंटिग्रेशन लेसन अँड सिमुलेशन लेसन",
        subtitle: "Micro-Teaching & Simulation Lessons",
        folder: "project_105",
        totalPages: 19,
        pdf: "105 मायक्रो टीचिंग इंटिग्रेशन लेसन अँड सिमुलेशन लेसन.pdf",
        curriculum: {
            objectives: [
                "अध्यापनाची मूलभूत कौशल्ये (उदा. स्पष्टीकरण, उद्दीपन बदल, फळालेखन) आत्मसात करणे. (Master core teaching skills like Explanation, Stimulus Variation, Blackboard Writing.)",
                "विविध अध्यापन कौशल्यांचे यशस्वी एकत्रीकरण करणे शिकणे. (Learn successful integration of different teaching skills.)",
                "आभासी व वर्ग अध्यापनाद्वारे आत्मविश्वास वाढवणे. (Build self-confidence through simulated and actual teaching.)"
            ],
            topics: [
                "सूक्ष्म-अध्यापन चक्र आणि पायऱ्या (Micro-Teaching Cycle and Steps)",
                "६ अध्यापन कौशल्ये: गृहपाठ, स्पष्टीकरण, प्रश्नकौशल्य, उद्दीपन बदल, फळालेखन, दृढीकरण (6 Core Skills)",
                "एकात्मिक पाठ आणि अध्यापन सराव (Integration Lessons and Practice)",
                "सिमुलेशन पाठ आणि प्रतिपुष्टी पद्धती (Simulation Lessons and Feedback Mechanism)"
            ],
            practicals: [
                "६ अध्यापन कौशल्यांचे सूक्ष्म पाठनियोजन आणि वर्ग सादरीकरण अहवाल. (Micro-lesson plans and reports of 6 teaching skills.)",
                "२ एकात्मिक पाठ आणि ४ सिमुलेशन पाठांचे नियोजन व सादरीकरण अहवाल. (Planning and presentation reports of 2 integration and 4 simulation lessons.)"
            ],
            highlight: "हा विषय एका शिकाऊ शिक्षकाला प्रत्यक्ष वर्गात उभे राहण्याचा आत्मविश्वास आणि उत्तम सादरीकरण कौशल्य देणारा पाया आहे. (A fundamental pillar that gives trainee teachers the confidence and presentation skills required in actual classrooms.)"
        }
    },
    project_106: {
        title: "१०६ आशय वाचन आणि चिंतन",
        subtitle: "Reading & Reflection on Texts",
        folder: "project_106",
        totalPages: 19,
        pdf: "106 आशय वाचन आणि चिंतन.pdf",
        curriculum: {
            objectives: [
                "वाचनाची कौशल्ये (जलद वाचन, सखोल वाचन) विकसित करणे. (Develop reading skills: skimming, scanning, critical reading.)",
                "शैक्षणिक साहित्याचे चिकित्सक वाचन आणि चिंतन करण्याची क्षमता वाढवणे. (Enhance capacity for critical reading and reflection on educational literature.)",
                "विचार आणि भावना लेखनाद्वारे स्पष्टपणे व्यक्त करणे. (Express thoughts and feelings clearly through writing.)"
            ],
            topics: [
                "वाचनाचे प्रकार आणि तंत्रे (Types and Techniques of Reading)",
                "मजकुराचे विश्लेषण, सारांश आणि मुख्य संकल्पना शोधणे (Text Analysis and Summarization)",
                "शैक्षणिक आणि चिंतनात्मक साहित्याचे वाचन (Reading of Educational and Reflective Texts)",
                "चिंतनशील अहवाल लेखन पद्धती (Reflective Report Writing Methodology)"
            ],
            practicals: [
                "एखाद्या शैक्षणिक किंवा समाजसुधारकाच्या आत्मचरित्राचे वाचन करून त्यावर चिंतन अहवाल तयार करणे. (Reading a biography of an educator/social reformer and preparing a reflective report.)",
                "विविध संशोधन लेख किंवा वर्तमानपत्रीय शैक्षणिक लेखांचे वाचन आणि सारांश लेखन. (Reading and summarizing research articles or educational columns.)"
            ],
            highlight: "शिक्षकाची वाचनसंस्कृती वृद्धिंगत करून त्याला चिकित्सक विचारवंत आणि सर्जनशील वाचक बनवण्यास मदत करतो. (Nurtures a teacher's reading habits to make them a critical thinker and a creative reader.)"
        }
    },
    project_107: {
        title: "१०७ योगा शिक्षण",
        subtitle: "Yoga Education",
        folder: "project_107",
        totalPages: 24,
        pdf: "107 योगा शिक्षण.pdf",
        curriculum: {
            objectives: [
                "योगशास्त्राचा प्राचीन इतिहास, तत्वज्ञान आणि अष्टांग योग समजून घेणे. (Understand ancient history, philosophy, and Ashtanga Yoga.)",
                "विविध आसने, प्राणायाम आणि शुद्धीक्रियांची प्रत्यक्ष माहिती व सराव करणे. (Learn and practice various Asanas, Pranayama, and Shatkarmas.)",
                "शालेय स्तरावर विद्यार्थ्यांमध्ये शारीरिक व मानसिक आरोग्य संवर्धनाचे महत्त्व रुजवणे. (Promote physical and mental health values among school students.)"
            ],
            topics: [
                "योग संकल्पना, इतिहास आणि पतंजली योगसूत्र (Yoga Concept, History, and Patanjali Yoga Sutra)",
                "अष्टांग योग: यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधी (Ashtanga Yoga Steps)",
                "आरोग्य संवर्धन आणि योगाद्वारे ताणतणाव व्यवस्थापन (Health Promotion and Stress Management through Yoga)",
                "योगासने आणि प्राणायाम पद्धती व खबरदारी (Yoga Asanas & Pranayama Techniques)"
            ],
            practicals: [
                "प्रमुख आसने (उदा. ताडासन, भुजंगासन, वज्रासन) आणि प्राणायाम (उदा. अनुलोम-विलोम, कपालभाती) सराव अहवाल. (Practice report on major Asanas and Pranayama.)",
                "शाळेत जागतिक योग दिन साजरा करण्यासाठी नियोजनाचा आराखडा तयार करणे. (Creating a planning layout for World Yoga Day celebration in schools.)"
            ],
            highlight: "निरोगी शरीरातच निरोगी मन वास करते; शिक्षकाच्या आणि विद्यार्थ्यांच्या सर्वांगीण शारीरिक-मानसिक विकासासाठी अत्यंत महत्त्वाचा विषय. (Healthy body houses a healthy mind; vital for holistic development of teachers and students alike.)"
        }
    },
    project_108: {
        title: "१०८ स्वजाणीव",
        subtitle: "Understanding of Self",
        folder: "project_108",
        totalPages: 24,
        pdf: "108 स्वजाणीव.pdf",
        curriculum: {
            objectives: [
                "स्वतःच्या क्षमता, बलस्थाने आणि कमतरता याविषयी स्वजाणीव (Self-Awareness) निर्माण करणे. (Develop self-awareness of one's own potentials, strengths, and weaknesses.)",
                "भावनिक बुद्धिमत्ता, ताणतणाव व्यवस्थापन आणि संप्रेषण कौशल्ये वाढवणे. (Enhance emotional intelligence, stress management, and communication skills.)",
                "शिक्षकीय व्यावसायिक नीतिमत्ता आणि मूल्ये विकसित करणे. (Develop professional ethics and moral values in teaching.)"
            ],
            topics: [
                "स्व-संकल्पना, स्व-आदर आणि आत्म-विश्वास (Self-Concept, Self-Esteem, and Confidence)",
                "भावनिक बुद्धिमत्ता आणि भावनांचे नियमन (Emotional Intelligence & Regulation)",
                "संवाद कौशल्ये, सुसंवाद आणि संघर्ष निवारण (Communication, Empathy, and Conflict Resolution)",
                "शिक्षकाची स्व-जाणीव आणि व्यावसायिक नीतिमत्ता (Teacher's Self-Reflection & Professional Ethics)"
            ],
            practicals: [
                "स्वतःचे स्व-विश्लेषण (SWOT Analysis - बलस्थाने, कमतरता, संधी, आव्हाने) अहवाल लिहणे. (Writing a personal SWOT Analysis report.)",
                "योग, ध्यान किंवा सकारात्मक मानसिक दृष्टिकोन वाढवणाऱ्या उपक्रमावर आधारित चिंतनात्मक अहवाल. (Reflective report on yoga, meditation, or positive mindset activities.)"
            ],
            highlight: "शिक्षकाला स्वतःच्या भावनांवर ताबा ठेवून विद्यार्थ्यांना अधिक संवेदनशीलतेने व स्नेहाने मार्गदर्शन करण्यास प्रेरित करतो. (Inspires teachers to regulate emotions and guide students with sensitivity, empathy, and affection.)"
        }
    },
    project_201: {
        title: "२०१ अध्ययन आणि अध्यापन",
        subtitle: "Learning & Teaching",
        folder: "project_201",
        totalPages: 14,
        pdf: "201 .pdf",
        curriculum: {
            objectives: [
                "अध्ययन प्रक्रिया व विविध सिद्धांत समजून घेणे. (Understand the process of learning and various learning theories.)",
                "अध्ययनार्थीच्या वैविध्यपूर्ण गरजा व त्यांच्या विविधतेचा आदर करणे. (Respect the diverse needs and individual differences of learners.)",
                "अध्यापन नियोजन, अध्यापनाच्या विविध पद्धती आणि तंत्रे प्रभावीपणे वापरणे. (Effectively plan and implement various methods, strategies, and techniques of teaching.)"
            ],
            topics: [
                "अध्ययनाचे स्वरूप, प्रक्रिया आणि घटक (Nature, Process, and Factors of Learning)",
                "अध्ययनाचे वर्तनावादी, बोधात्मक आणि समाज-रचनावादी सिद्धांत (Behaviorist, Cognitive, and Social-Constructivist Theories)",
                "अध्यापनाचे नियोजन, प्रतिमाने आणि अध्यापन कौशल्ये (Teaching Models, Planning, and Instructional Skills)",
                "अध्ययनार्थी मधील वैयक्तिक भिन्नता आणि सर्वसमावेशक वर्गखोली (Individual Differences and Inclusive Classroom)"
            ],
            practicals: [
                "एखाद्या कठीण संकल्पनेच्या अध्यापनासाठी रंजक खेळ किंवा अध्यापन साहित्याची निर्मिती. (Designing games or educational materials to teach a complex mathematical/scientific concept.)",
                "विद्यार्थ्यांच्या विविध अध्ययन शैलींचा अभ्यास करणारा अहवाल तयार करणे. (Conducting a study and writing a report on students' diverse learning styles.)"
            ],
            highlight: "विद्यार्थ्यांच्या अध्ययन क्षमतांचा सखोल अभ्यास करून वर्गखोलीत रंजक, कृतीशील आणि सर्वसमावेशक अध्यापन करण्यासाठी शिक्षकाला सिद्ध करतो. (Equips teachers to design engaging, active, and inclusive classroom learning experiences based on a deep understanding of student capabilities.)"
        }
    },
    project_202: {
        title: "२०२ अध्ययनासाठी मूल्यमापन व मूल्यनिर्धारण",
        subtitle: "Assessment & Evaluation for Learning",
        folder: "project_202",
        totalPages: 11,
        pdf: "202.pdf",
        curriculum: {
            objectives: [
                "मापन, मूल्यनिर्धारण आणि मूल्यमापन यांमधील फरक स्पष्ट करणे. (Differentiate between measurement, assessment, and evaluation.)",
                "आकारिक व संकलित मूल्यमापनाचे तंत्रे विकसित करणे. (Develop techniques for Formative and Summative assessment.)",
                "मूल्यमापनाची आधुनिक तंत्रे जसे की रुब्रिक्स आणि पोर्टफोलिओ वापरणे. (Utilize modern evaluation tools like Rubrics and Portfolios.)"
            ],
            topics: [
                "मूल्यमापन आणि मूल्यनिर्धारण संकल्पना (Concepts of Assessment, Evaluation, and Measurement)",
                "आकारिक (Formative) आणि संकलित (Summative) मूल्यमापन (Formative and Summative Evaluation)",
                "मूल्यमापनाची साधने व तंत्रे - चाचण्या, रुब्रिक्स आणि निरीक्षण (Tools and Techniques of Assessment: Tests, Rubrics, and Observation)",
                "गुणात्मक व सांख्यिकीय विश्लेषण - गुण विभागणी व आलेख (Quantitative & Statistical Analysis of Test Scores: Mean, Median, and Graphs)"
            ],
            practicals: [
                "शालेय विद्यार्थ्यांसाठी एक नमुना सराव चाचणी प्रश्नपत्रिका आणि गुणदान योजना (Blue Print) तयार करणे. (Designing a model unit test question paper along with a blueprint and marking scheme.)",
                "वर्ग चाचणीच्या गुणांचे सांख्यिकीय विश्लेषण व आलेख अहवाल तयार करणे. (Statistical analysis and graphical representation of class test marks.)"
            ],
            highlight: "केवळ परीक्षा घेणे नव्हे, तर मूल्यमापनाद्वारे विद्यार्थ्यांच्या प्रगतीचा माग काढून त्यांच्या अध्ययनात सुधारणा कशी करावी, याचे शास्त्रशुद्ध प्रशिक्षण देते. (Goes beyond traditional exams to provide scientific training on using feedback and diagnostic assessment to enhance student learning.)"
        }
    },
    project_203: {
        title: "२०३ शिक्षणातील भारतीय ज्ञान प्रणाली",
        subtitle: "Indian Knowledge Systems In Education",
        folder: "project_203",
        totalPages: 15,
        pdf: "203.pdf",
        curriculum: {
            objectives: [
                "प्राचीन भारतीय शिक्षण पद्धती आणि तिचे तत्वज्ञान समजून घेणे. (Understand ancient Indian educational philosophies and traditions.)",
                "गणितातील आणि विज्ञानातील भारतीय वारसा व योगदान अभ्यासणे. (Study India's contribution and heritage in Mathematics and Sciences.)",
                "NEP २०२० च्या अनुषंगाने वर्गात भारतीय ज्ञान प्रणालीचे एकात्मिकरण करणे. (Integrate Indian Knowledge Systems (IKS) into modern pedagogy aligned with NEP 2020.)"
            ],
            topics: [
                "भारतीय ज्ञान प्रणालीची संकल्पना आणि इतिहास (Concept, Characteristics, and Historical Evolution of IKS)",
                "प्राचीन शिक्षण केंद्रे - तक्षशिला, नालंदा आणि गुरुकुल पद्धती (Ancient Educational Centers: Gurukul, Takshashila, and Nalanda)",
                "गणितातील व खगोलशास्त्रातील भारतीय योगदान (India's Contributions to Mathematics (e.g. zero, Vedic math) and Astronomy)",
                "आरोग्य, योग, पर्यावरण संवर्धन आणि मूल्याधारित शिक्षण (Traditional Health Systems (Ayurveda), Ecology, and Value-Based Education)"
            ],
            practicals: [
                "वैदिक गणितातील (Vedic Mathematics) काही प्रमुख सूत्रांचा अभ्यास व त्यांच्या अध्यापनाचा शालेय पाठ तयार करणे. (Studying Vedic Math principles and preparing a lesson plan for school classrooms.)",
                "प्राचीन शिक्षण पद्धती आणि आधुनिक शिक्षण पद्धती यांमधील मूल्यांवर आधारित तुलनात्मक प्रकल्प. (A comparative project on values between ancient gurukul systems and modern schooling.)"
            ],
            highlight: "विद्यार्थ्यांमध्ये आपल्या समृद्ध ऐतिहासिक वारशाविषयी अभिमान निर्माण करून आधुनिक वैज्ञानिक दृष्टिकोनाला भारतीय जीवनमूल्यांची जोड देणारा सुजाण नागरिक घडवण्यास मदत करतो. (Nurtures global citizens by blending rich ancient Indian heritage with modern scientific temper and life values.)"
        }
    },
    project_204: {
        title: "२०४ अध्यापन सक्षमता २: सराव पाठ",
        subtitle: "Teaching Competency II: Practice Lesson",
        folder: "project_204",
        totalPages: 12,
        pdf: "204.pdf",
        curriculum: {
            objectives: [
                "प्रत्यक्ष शालेय वर्गात आत्मविश्वासपूर्वक अध्यापन करणे. (Instruct school classrooms with confidence in real school environments.)",
                "गणिताचे व इतर अध्यापन विषयांचे उत्कृष्ट पाठ टाचण (Lesson Plan) तयार करणे. (Design excellent and structured lesson plans for school subjects.)",
                "विविध अध्यापन कौशल्ये, साधने आणि मूल्यमापन तंत्रे प्रत्यक्ष वर्गात राबवणे. (Execute various teaching skills, aids, and evaluation techniques in class.)"
            ],
            topics: [
                "शालेय पाठ टाचण रचना आणि पायऱ्या (Syllabus and Format of Practice Lesson Plans)",
                "विविध शैक्षणिक साधनांचे नियोजन व प्रत्यक्ष वापर (Planning and Utilization of Teaching Learning Materials (TLMs))",
                "वर्गातील शिस्त, वेळ व्यवस्थापन आणि विद्यार्थ्यांची वर्ग सहभागिता (Classroom Discipline, Time Management, and Student Participation)",
                "वर्गातील मूल्यमापन आणि पाठाचे आत्मपरीक्षण अहवाल (Classroom Assessment and Reflective Self-Evaluation of lessons)"
            ],
            practicals: [
                "प्रत्यक्ष माध्यमिक शाळेमध्ये जाऊन विविध विषयांचे एकूण १२ ते १५ पाठ यशस्वीरित्या घेणे व त्यांचा सविस्तर अहवाल तयार करणे. (Successfully delivering 12-15 practice lessons in real secondary schools and compiling a detailed reflective report folder.)",
                "पाठाच्या सादरीकरणाचे मार्गदर्शक शिक्षकांद्वारे मूल्यमापन आणि स्वाक्षरीकृत नोंदी. (Evaluations and signed feedback reports from cooperative school mentors.)"
            ],
            highlight: "शिकाऊ शिक्षकाला प्रत्यक्ष शालेय वातावरणात उभे करून अध्यापनाचे कौशल्य समृद्ध करणारा आणि एक खरा शिक्षक घडवणारा अत्यंत महत्त्वाचा टप्पा. (The foundational practical stage that transforms a trainee teacher into a professional instructor through hands-on teaching experience.)"
        }
    },
    project_205: {
        title: "२०५ अध्यापन सक्षमता ३: छात्रसेवाकाळ / इंटर्नशिप",
        subtitle: "Teaching Competency III: Internship",
        folder: "project_205",
        totalPages: 25,
        pdf: "205.pdf",
        curriculum: {
            objectives: [
                "संपूर्ण शालेय कामकाजाचा अनुभव (Internship) मिळवणे. (Gain comprehensive and holistic experience of school administration and daily duties.)",
                "सहशालेय उपक्रम, परीक्षा काम आणि दप्तर व्यवस्थापन प्रत्यक्ष करणे. (Manage co-curricular activities, exam administration, and official registers.)",
                "शाळेतील विविध घटकांशी संवाद आणि समन्वय कौशल्ये विकसित करणे. (Develop professional communication and coordination skills with school stakeholders.)"
            ],
            topics: [
                "छात्रसेवाकाळातील भूमिका आणि जबाबदाऱ्या (Roles and Responsibilities during School Internship)",
                "सहशालेय व सांस्कृतिक उपक्रमांचे आयोजन (Organizing Co-curricular and Cultural Events)",
                "शाळेतील विविध अभिलेख (Registers), दप्तर आणि निकालांचे व्यवस्थापन (Maintenance of School Records, Progress Cards, and registers)",
                "पालक सभा, शाळा व्यवस्थापन समिती (SMC) आणि शालेय परिसराचे निरीक्षण (Parent Meetings, SMC, and School Infrastructure Studies)"
            ],
            practicals: [
                "माध्यमिक शाळेत ४ ते ८ आठवड्यांचा छात्रसेवाकाळ (Internship) पूर्ण करणे. (Completing a 4-8 week continuous internship in a secondary school.)",
                "सहशालेय उपक्रमांचा सविस्तर अहवाल आणि शाळेच्या दैनंदिन कामकाजाची दैनंदिनी (Internship Diary) लिहिणे. (Compiling daily reflective logs and a comprehensive report on organizing co-curricular school activities.)"
            ],
            highlight: "शिक्षकाला केवळ वर्गापुरता मर्यादित न ठेवता, संपूर्ण शालेय प्रशासनाचे, उपक्रमांचे आणि दप्तर व्यवस्थापनाचे परिपूर्ण व्यावसायिक भान देणारा अनुभव. (Immersive full-time training that gives teachers a complete grasp of school administration, co-curricular planning, and leadership.)"
        }
    },
    project_206: {
        title: "२०६ व्यावसायिक क्षमता वाढवणे (EPC)",
        subtitle: "BED 206: Enhancing Professional Capacities (EPC)",
        folder: "project_206",
        totalPages: 21,
        pdf: "206.pdf",
        curriculum: {
            objectives: [
                "शैक्षणिक कार्यक्रम व्यवस्थापनाची संकल्पना आणि महत्त्व समजून घेणे. (Understand the concept and importance of educational event management.)",
                "शैक्षणिक कार्यक्रमांच्या नियोजनाचे, अंमलबजावणीचे आणि मूल्यमापनाचे कौशल्य विकसित करणे. (Develop the skills of planning, executing, and evaluating educational events.)",
                "भारतातील विविध डिजिटल शैक्षणिक उपक्रमांचा अभ्यास करणे. (Study various digital initiatives in Indian education like SWAYAM, DIKSHA, and NPTEL.)",
                "डिजिटल प्लॅटफॉर्म्स आणि ई-लर्निंग साधनांचा प्रभावी वापर करण्याचे कौशल्य आत्मसात करणे. (Acquire skills in utilizing digital platforms and e-learning resources effectively.)"
            ],
            topics: [
                "शैक्षणिक कार्यक्रम व्यवस्थापनाची संकल्पना (Concept of Educational Event Management)",
                "कार्यक्रमाचे नियोजन, अंमलबजावणी आणि मूल्यमापन (Planning, Execution, and Evaluation of Educational Events)",
                "भारतातील डिजिटल शैक्षणिक उपक्रम (Digital Initiatives in Indian Education - SWAYAM, DIKSHA, NPTEL, etc.)",
                "ई-पोर्टफोलिओ आणि डिजिटल अध्यापन साधने (E-Portfolio and Digital Learning Tools)"
            ],
            practicals: [
                "एका शैक्षणिक कार्यक्रमाचे (प्रदर्शन, परिसंवाद, कार्यशाळा किंवा सांस्कृतिक कार्यक्रम) सविस्तर नियोजन, आयोजन व अहवाल लेखन करणे. (Planning, organizing, and writing a detailed report on an educational event.)",
                "डिजिटल उपक्रम किंवा ई-अध्ययन साधनाचा (उदा. दीक्षा ॲप, ऑनलाईन प्रमाणपत्र कोर्स) अभ्यास करून चिंतन अहवाल सादर करणे. (Studying a digital initiative or e-learning tool and submitting a reflective report.)"
            ],
            highlight: "व्यावसायिक क्षमता वाढवण्याकरिता व्यवस्थापकीय कौशल्ये आणि आधुनिक डिजिटल शैक्षणिक उपक्रमांचे प्रत्यक्ष उपयोजन. (Practical application of managerial skills and modern digital initiatives for professional competency development.)"
        }
    },
    project_207: {
        title: "२०७ माहिती संप्रेषण तंत्रज्ञानाचा वापर आणि डिजिटल शिक्षण",
        subtitle: "BED 207: Application of ICT and Digital Learning",
        folder: "project_207",
        totalPages: 18,
        pdf: "207.pdf",
        curriculum: {
            objectives: [
                "शिक्षणात माहिती संप्रेषण तंत्रज्ञान (ICT) आणि डिजिटल शिक्षणाची संकल्पना समजून घेणे. (Understand the concepts of ICT and digital learning in education.)",
                "संगणक हार्डवेअर, सॉफ्टवेअर आणि शैक्षणिक साधनांच्या वापरात प्राविण्य मिळवणे. (Develop proficiency in using computer hardware, software, and educational software.)",
                "अध्यापन नियोजन, वर्गातील अध्यापन आणि मूल्यमापनात ICT साधनांचा मेळ घालणे. (Integrate ICT tools in lesson planning, classroom teaching, and student assessment.)",
                "सायबर सुरक्षा, कॉपीराईट कायदे आणि डिजिटल नागरिकत्वाबद्दल जागरूकता निर्माण करणे. (Foster awareness about cyber security, copyright laws, and digital citizenship.)"
            ],
            topics: [
                "माहिती संप्रेषण तंत्रज्ञान (ICT) आणि डिजिटल शिक्षणाची ओळख (Introduction to ICT and Digital Learning)",
                "शैक्षणिक सॉफ्टवेअर आणि ऑफिस टूल्सचा वापर (Using Educational Software and Office Tools)",
                "तंत्रज्ञान-समृद्ध अध्यापन पद्धती व मूल्यमापन (Technology-integrated Teaching Methods and Assessment)",
                "सायबर सुरक्षा, कायदे आणि नैतिक वापर (Cyber Security, Intellectual Property, and Ethical Use)"
            ],
            practicals: [
                "तंत्रज्ञान-समृद्ध पाठाचे नियोजन करणे आणि डिजिटल अध्यापन साहित्य (सादरीकरण किंवा शैक्षणिक व्हिडिओ) तयार करणे. (Designing a technology-integrated lesson plan and creating digital learning resources like PPTs or videos.)",
                "ऑनलाईन मूल्यमापन साधन किंवा चाचणी (Google Forms, Kahoot इ.) तयार करून तिचे गुणात्मक सांख्यिकीय विश्लेषण करणे. (Designing and administering an online assessment test and performing its statistical analysis.)"
            ],
            highlight: "शिक्षणाचा दर्जा सुधारण्यासाठी आणि अध्यापनात नाविन्यता आणण्यासाठी माहिती संप्रेषण तंत्रज्ञानाचा (ICT) आणि डिजिटल साधनांचा प्रभावी वापर. (Effective integration of Information and Communication Technology (ICT) and digital media to enhance teaching and learning quality.)"
        }
    },
    project_208: {
        title: "२०८ समुदाय सहभाग आणि पोहोच उपक्रम",
        subtitle: "BED 208: Community Engagement & Outreach Activities",
        folder: "project_208",
        totalPages: 19,
        pdf: "208.pdf",
        curriculum: {
            objectives: [
                "समुदायाची रचना, संसाधने आणि विविध सामाजिक समस्या समजून घेणे. (Understand community structure, resources, and various social issues.)",
                "सामाजिक समस्या आणि समाजातील दुर्लक्षित घटकांबद्दल संवेदनशीलता विकसित करणे. (Develop sensitivity towards social issues and marginalized sections of society.)",
                "समुदाय आधारित जनजागृती मोहिमांचे नियोजन आणि अंमलबजावणी करणे. (Plan, organize, and execute community-based awareness campaigns.)",
                "समुदाय विकासासाठी स्थानिक संस्था, स्वयंसेवी संस्था आणि हितधारकांशी समन्वय साधणे. (Coordinate with local agencies, NGOs, and stakeholders for community development.)"
            ],
            topics: [
                "समुदाय सहभागाची संकल्पना आणि महत्त्व (Concept and Importance of Community Engagement)",
                "शाळा आणि समुदाय संबंध (School-Community Relationship)",
                "पोहोच उपक्रमांचे नियोजन आणि व्यवस्थापन (Planning and Management of Outreach Activities)",
                "विविध सामाजिक समस्या आणि जनजागृती (Social Issues and Community Awareness)"
            ],
            practicals: [
                "समुदाय आधारित जनजागृती मोहीम (उदा. स्वच्छता अभियान, आरोग्य जनजागृती, साक्षरता मोहीम) आयोजित करून अहवाल सादर करणे. (Organizing a community-based awareness campaign and submitting a reflective report.)",
                "पोहोच उपक्रमांतर्गत समाजोपयोगी संस्थांना (उदा. अनाथालय, वृद्धाश्रम, विशेष शाळा, किंवा ग्रामीण विकास सर्वेक्षण) भेट देऊन सविस्तर प्रकल्प अहवाल सादर करणे. (Visiting civic/outreach organizations and submitting a detailed project report.)"
            ],
            highlight: "शिक्षकाला सामाजिक भान देणे, समाजातील विविध घटकांशी संवाद साधणे आणि प्रत्यक्ष कामातून समाज उपयोगी जीवनमूल्ये रुजवणे. (Cultivating social sensitivity and civic responsibility in future teachers through direct community service and engagement.)"
        }
    },
    project_209: {
        title: "२०९ ई-पोर्टफोलिओ आणि तोंडी परीक्षा",
        subtitle: "BED 209: Portfolio and Viva",
        folder: "project_209",
        totalPages: 14,
        pdf: "209.pdf",
        curriculum: {
            objectives: [
                "संपूर्ण बी.एड. अभ्यासक्रमातील शैक्षणिक आणि प्रात्यक्षिक नोंदींचे पद्धतशीर संकलन करणे. (Systematically organize academic and practical records throughout the B.Ed. program.)",
                "अध्ययन अनुभवांच्या दस्तऐवजीकरणातून चिंतनशील सरावाची सवय लावणे. (Develop reflective practices through documentation of learning experiences.)",
                "बी.एड. मधील यश आणि कृतींचे प्रदर्शन करणारा सर्वसमावेशक ई-पोर्टफोलिओ तयार करणे. (Design a comprehensive physical or digital e-portfolio showcasing B.Ed. achievements.)",
                "अंतिम तोंडी परीक्षेची तयारी करणे आणि शैक्षणिक निष्पत्तींचे सादरीकरण करणे. (Prepare for the final oral examination and present academic outcomes.)"
            ],
            topics: [
                "ई-पोर्टफोलिओची संकल्पना, महत्त्व आणि रचना (Concept, Importance, and Structure of E-Portfolio)",
                "शैक्षणिक कामगिरीचे पद्धतशीर दस्तऐवजीकरण (Systematic Documentation of Academic Work)",
                "स्व-अध्ययन चिंतन आणि निष्पत्ती (Reflective Thinking and Self-Assessment)",
                "तोंडी परीक्षेचे सादरीकरण आणि कौशल्ये (Viva-Voce Presentation Skills and Preparation)"
            ],
            practicals: [
                "सर्व प्रमाणपत्रे, पाठ टाचणे, इंटर्नशिप दैनंदिनी आणि प्रात्यक्षिक अहवाल संकलित करून एक उत्कृष्ट व्यावसायिक ई-पोर्टफोलिओ तयार करणे. (Building and organizing a professional B.Ed. e-portfolio compiling all academic and practical outcomes.)",
                "अंतिम तोंडी परीक्षेला सामोरे जाणे आणि बाह्य परीक्षकांसमोर आपल्या शैक्षणिक कार्याचे प्रभावी सादरीकरण करणे. (Facing the final viva-voce examination and presenting academic work successfully.)"
            ],
            highlight: "संपूर्ण शैक्षणिक वर्षातील प्रगतीचे, प्रात्यक्षिकांचे आणि सर्जनशील कामाचे सुनियोजित संकलन आणि अंतिम तोंडी परीक्षा सादरीकरण. (Elegant documentation of the entire B.Ed. learning journey, including all practicals, co-curricular records, and the final oral exam presentation.)"
        }
    }
};

let activeProjectId = null;
let activePageIndex = 1;

function toggleViewerInfo(forceState) {
    const panel = document.getElementById('viewer-info-panel');
    const btn = document.getElementById('viewer-info-btn');
    if (!panel) return;
    
    let nextState = !panel.classList.contains('active');
    if (typeof forceState === 'boolean') {
        nextState = forceState;
    }
    
    if (nextState) {
        panel.classList.add('active');
        if (btn) btn.classList.add('active');
    } else {
        panel.classList.remove('active');
        if (btn) btn.classList.remove('active');
    }
}

function openProject(projectId) {
    const project = projectsData[projectId];
    if (!project) return;
    
    activeProjectId = projectId;
    activePageIndex = 1;
    
    // Set headers
    document.getElementById('viewer-project-title').textContent = project.title;
    document.getElementById('viewer-project-subtitle').textContent = project.subtitle;
    document.getElementById('viewer-download-pdf').href = encodeURI(project.pdf);
    
    // Ensure the side panel information is closed initially when opening a new project
    toggleViewerInfo(false);
    
    // Dynamically build and render syllabus curriculum data inside the sliding panel
    const curr = project.curriculum;
    const infoContent = document.getElementById('viewer-info-content');
    if (infoContent) {
        if (curr) {
            let html = `
                <!-- Highlight Takeaway -->
                <div class="highlight-box">
                    <p class="highlight-content">${curr.highlight}</p>
                </div>
                
                <!-- Key Objectives -->
                <div class="info-section">
                    <h5 class="info-section-title">
                        <span class="info-section-icon">🎯</span> मुख्य उद्दिष्टे / Objectives
                    </h5>
                    <ul class="info-list">
                        ${curr.objectives.map(obj => `<li class="info-list-item">${obj}</li>`).join('')}
                    </ul>
                </div>
                
                <!-- Practical Projects -->
                <div class="info-section">
                    <h5 class="info-section-title">
                        <span class="info-section-icon">🛠️</span> प्रात्यक्षिक कार्य व प्रकल्प / Practicals
                    </h5>
                    <ul class="info-list">
                        ${curr.practicals.map(prac => `<li class="info-list-item">${prac}</li>`).join('')}
                    </ul>
                </div>

                <!-- Syllabus Topics -->
                <div class="info-section">
                    <h5 class="info-section-title">
                        <span class="info-section-icon">📚</span> अभ्यासक्रम घटक / Syllabus Topics
                    </h5>
                    <ul class="info-list">
                        ${curr.topics.map(top => `<li class="info-list-item">${top}</li>`).join('')}
                    </ul>
                </div>
            `;
            infoContent.innerHTML = html;
        } else {
            infoContent.innerHTML = '<p style="color: #64748b; font-size: 0.9rem; text-align: center; margin-top: 2rem;">माहिती उपलब्ध नाही. / Info not available.</p>';
        }
    }
    
    // Show modal
    const modal = document.getElementById('project-viewer-modal');
    modal.style.display = 'flex';
    // Force reflow for opacity transition
    modal.offsetHeight;
    modal.classList.add('active');
    
    // Reset canvas scroll position to top
    const canvas = document.querySelector('.viewer-canvas');
    if (canvas) canvas.scrollTop = 0;
    
    // Generate thumbnails
    generateThumbnails(project);
    
    // Load first page
    loadPage(1);
    
    // Disable background scrolling
    document.body.style.overflow = 'hidden';
}

function closeProjectViewer() {
    const modal = document.getElementById('project-viewer-modal');
    modal.classList.remove('active');
    
    // Collapse panel when viewer is closed
    toggleViewerInfo(false);
    
    setTimeout(() => {
        modal.style.display = 'none';
        // Clear panel contents when closed
        const infoContent = document.getElementById('viewer-info-content');
        if (infoContent) infoContent.innerHTML = '';
    }, 400);
    
    // Re-enable background scrolling
    document.body.style.overflow = '';
    
    activeProjectId = null;
    activePageIndex = 1;
}


function generateThumbnails(project) {
    const container = document.getElementById('viewer-thumbnails');
    container.innerHTML = '';
    
    for (let i = 1; i <= project.totalPages; i++) {
        const thumb = document.createElement('div');
        thumb.className = `thumb-item ${i === 1 ? 'active' : ''}`;
        thumb.id = `thumb-${i}`;
        thumb.onclick = () => loadPage(i);
        
        const img = document.createElement('img');
        // Lazy-load thumbnail images
        img.src = `${project.folder}/page_${i}.webp`;
        img.alt = `Page ${i} thumbnail`;
        img.loading = 'lazy';
        
        const label = document.createElement('div');
        label.className = 'thumb-label';
        label.textContent = i;
        
        thumb.appendChild(img);
        thumb.appendChild(label);
        container.appendChild(thumb);
    }
}

function loadPage(pageIndex) {
    if (!activeProjectId) return;
    const project = projectsData[activeProjectId];
    if (pageIndex < 1 || pageIndex > project.totalPages) return;
    
    activePageIndex = pageIndex;
    
    // Reset canvas scroll position to top when page changes
    const canvas = document.querySelector('.viewer-canvas');
    if (canvas) canvas.scrollTop = 0;
    
    // Update loading spinner
    const spinner = document.getElementById('viewer-spinner');
    spinner.classList.add('active');
    
    // Update active thumbnail
    document.querySelectorAll('.thumb-item').forEach(thumb => {
        thumb.classList.remove('active');
    });
    const activeThumb = document.getElementById(`thumb-${pageIndex}`);
    if (activeThumb) {
        activeThumb.classList.add('active');
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Update main image
    const mainImg = document.getElementById('viewer-active-image');
    
    // Setup transition zoom-in effect
    mainImg.style.opacity = '0.3';
    mainImg.style.transform = 'scale(0.98)';
    
    mainImg.onload = () => {
        spinner.classList.remove('active');
        mainImg.style.opacity = '1';
        mainImg.style.transform = 'scale(1)';
    };
    
    mainImg.src = `${project.folder}/page_${pageIndex}.webp`;
    
    // Update page indicator and navigation buttons
    document.getElementById('viewer-page-indicator').textContent = `Page ${pageIndex} of ${project.totalPages} / पान ${pageIndex} पैकी ${project.totalPages}`;
    
    document.getElementById('viewer-prev-btn').disabled = (pageIndex === 1);
    document.getElementById('viewer-next-btn').disabled = (pageIndex === project.totalPages);
    
    // Preload next and prev pages in background
    if (pageIndex < project.totalPages) {
        const nextImg = new Image();
        nextImg.src = `${project.folder}/page_${pageIndex + 1}.webp`;
    }
    if (pageIndex > 1) {
        const prevImg = new Image();
        prevImg.src = `${project.folder}/page_${pageIndex - 1}.webp`;
    }
}

function navigateViewer(direction) {
    if (!activeProjectId) return;
    const newPage = activePageIndex + direction;
    loadPage(newPage);
}

// Event Listeners for Viewer (Close on Backdrop click, Keyboard navigation, Touch gestures)
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('project-viewer-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProjectViewer();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Gallery lightbox Escape close support
        const galleryLightbox = document.getElementById('gallery-lightbox');
        if (galleryLightbox && galleryLightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
            return;
        }

        if (!activeProjectId) return;
        
        if (e.key === 'ArrowRight') {
            navigateViewer(1);
        } else if (e.key === 'ArrowLeft') {
            navigateViewer(-1);
        } else if (e.key === 'Escape') {
            closeProjectViewer();
        }
    });
    
    // Touch swipe gestures support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    const canvas = document.querySelector('.viewer-canvas');
    
    if (canvas) {
        canvas.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        canvas.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50; // pixels
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe Left -> Next Page
            navigateViewer(1);
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe Right -> Prev Page
            navigateViewer(-1);
        }
    }
});

// ==========================================================================
// B.Ed. Activity Photo Gallery Interactivity
// ==========================================================================

function openLightbox(src, category, title, desc) {
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');

    if (lightbox && lightboxImg && lightboxTitle && lightboxDesc) {
        lightboxImg.src = src;
        lightboxTitle.innerHTML = `<span style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.1em; color: #8B1E3F; display: block; margin-bottom: 6px; font-weight: 700; font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif;">${category}</span>${title}`;
        lightboxDesc.textContent = desc;

        lightbox.style.display = 'flex';
        // Force reflow for smooth transition opacity
        lightbox.offsetHeight;
        lightbox.classList.add('active');
        
        // Disable background body scrolling
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightbox.style.display = 'none';
        }, 300); // Matches the transition timing of active class
        
        // Enable background body scrolling if project viewer is not open
        if (!activeProjectId) {
            document.body.style.overflow = '';
        }
    }
}

// Initialize Gallery Filters and click listeners
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Set up filter buttons click events with active transition clearing to avoid layout freezes or flashes
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Clear any pending timeout functions to prevent race conditions on fast click
                if (item.showTimeout) clearTimeout(item.showTimeout);
                if (item.hideTimeout) clearTimeout(item.hideTimeout);

                if (filterValue === 'all' || itemCategory === filterValue) {
                    // Show item with transition
                    item.style.display = 'block';
                    // Force a micro-layout recalculation for display block to register before opacity transition
                    item.offsetHeight;
                    item.showTimeout = setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    }, 20);
                } else {
                    // Hide item with transition
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95) translateY(8px)';
                    item.hideTimeout = setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Gallery Item click event to open Lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const categoryEl = item.querySelector('.gallery-item-category');
            const titleEl = item.querySelector('.gallery-item-title');
            const descEl = item.querySelector('.gallery-item-desc');

            if (img && categoryEl && titleEl && descEl) {
                openLightbox(
                    img.getAttribute('src'),
                    categoryEl.textContent,
                    titleEl.textContent,
                    descEl.textContent
                );
            }
        });
    });

    // Close Lightbox on any click inside the modal (backdrop, image, close button, or caption)
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', () => {
            closeLightbox();
        });
    }
});

// ==========================================================================
// B.Ed. Semester Filtering Switcher Logic
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const semBtns = document.querySelectorAll('.semester-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Set initial display states: show sem1, hide sem2
    projectCards.forEach(card => {
        const sem = card.getAttribute('data-semester');
        if (sem === 'sem2') {
            card.style.display = 'none';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95) translateY(12px)';
        } else {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
        }
    });
    
    semBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            semBtns.forEach(b => {
                b.classList.remove('active');
            });
            
            btn.classList.add('active');
            const semester = btn.getAttribute('data-semester');
            
            projectCards.forEach(card => {
                const cardSem = card.getAttribute('data-semester');
                
                // Clear any pending timeout functions to prevent race conditions on fast click
                if (card.showTimeout) clearTimeout(card.showTimeout);
                
                if (cardSem === semester) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95) translateY(12px)';
                    // Force a micro-layout recalculation for display block to register before opacity transition
                    card.offsetHeight;
                    card.showTimeout = setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    }, 20);
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95) translateY(12px)';
                }
            });
        });
    });
});

// B.Ed. Interactive Reflections Accordion Logic
function switchReflection(index) {
    const items = document.querySelectorAll('.reflection-tab-item');
    items.forEach((item, idx) => {
        const content = item.querySelector('.reflection-tab-content');
        if (idx === index) {
            item.classList.add('active');
            if (content) {
                content.style.display = 'block';
                content.offsetHeight; // force layout reflow
                content.style.opacity = '1';
                content.style.maxHeight = (content.scrollHeight + 80) + 'px';
            }
        } else {
            item.classList.remove('active');
            if (content) {
                content.style.display = 'none';
                content.style.opacity = '0';
                content.style.maxHeight = '0';
            }
        }
    });
}

// Scroll-to-Top Button Interactive Logic
document.addEventListener('DOMContentLoaded', () => {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (!scrollToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 450) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// SPPU B.Ed. Examiners Welcome Popup Logic
document.addEventListener('DOMContentLoaded', () => {
    const welcomeToast = document.getElementById('welcome-toast');
    if (!welcomeToast) return;
    
    // Open the popup modal after 1 second
    setTimeout(() => {
        welcomeToast.classList.add('show');
    }, 1000);

    // Close the popup when clicking anywhere on the website
    // A micro-delay prevents the initial loading/rendering clicks from immediately dismissing it
    setTimeout(() => {
        document.addEventListener('click', closeWelcomeToast);
    }, 1200);
});

function closeWelcomeToast() {
    const welcomeToast = document.getElementById('welcome-toast');
    if (welcomeToast && welcomeToast.classList.contains('show')) {
        welcomeToast.classList.remove('show');
        // Clean up the global click listener
        document.removeEventListener('click', closeWelcomeToast);
    }
}

// ==========================================================================
// B.Ed. Examiner Feedback Corner / Digital Guestbook Logic
// ==========================================================================
// One-time automated cleanup to wipe previous test entries from browser memory
const CLEAN_VERSION = 'sppu_guestbook_clean_v3';
if (!localStorage.getItem(CLEAN_VERSION)) {
    localStorage.removeItem('sppu_examiner_feedbacks');
    localStorage.setItem(CLEAN_VERSION, 'true');
}

let currentRating = 5;

function setRating(val) {
    currentRating = val;
    document.getElementById('examiner-rating').value = val;
    
    const stars = document.querySelectorAll('.star-rating-selector .rating-star');
    stars.forEach((star, idx) => {
        if (idx < val) {
            star.classList.add('selected');
        } else {
            star.classList.remove('selected');
        }
    });
}

// Prepopulate mock feedbacks if empty
const defaultFeedbacks = [];

function getFeedbacks() {
    const stored = localStorage.getItem('sppu_examiner_feedbacks');
    if (!stored) {
        localStorage.setItem('sppu_examiner_feedbacks', JSON.stringify(defaultFeedbacks));
        return defaultFeedbacks;
    }
    
    // Auto-clean any previously stored mock reviews to ensure a perfectly clean slate
    let feedbacks = JSON.parse(stored);
    const hasMocks = feedbacks.some(fb => fb.id && fb.id.startsWith('mock-'));
    if (hasMocks) {
        feedbacks = feedbacks.filter(fb => !fb.id || !fb.id.startsWith('mock-'));
        localStorage.setItem('sppu_examiner_feedbacks', JSON.stringify(feedbacks));
    }
    return feedbacks;
}

function renderFeedbacks() {
    const listContainer = document.getElementById('feedback-list-container');
    if (!listContainer) return;
    
    const feedbacks = getFeedbacks();
    listContainer.innerHTML = '';
    
    if (feedbacks.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem 1.5rem; color: #64748b; display: flex; flex-direction: column; align-items: center; gap: 12px; margin: auto 0;">
                <span style="font-size: 3rem; filter: drop-shadow(0 4px 10px rgba(255, 20, 147, 0.15));">💝</span>
                <p style="font-weight: 700; color: #475569; font-size: 1.05rem; font-family: 'Poppins', sans-serif; margin: 0;">Waiting for your blessings / शुभाशीर्वादाची प्रतीक्षा...</p>
                <p style="font-size: 0.85rem; max-width: 250px; line-height: 1.4; margin: 0;">Be the first esteemed examiner to leave a remark! / आपले मूल्यवान अभिप्राय नोंदवणारे पहिले परीक्षक व्हा!</p>
            </div>
        `;
        return;
    }
    
    feedbacks.forEach(item => {
        // Safe initials extractor that handles devanagari and titles
        const cleanName = item.name.replace(/(Dr\.|Prof\.|डॉ\.|प्रा\.)/g, '').trim();
        const initials = cleanName.substring(0, 2).toUpperCase() || 'EX';
            
        let starsHTML = '';
        for (let i = 0; i < 5; i++) {
            starsHTML += `<span style="color: ${i < item.rating ? '#FFD700' : '#cbd5e1'};">★</span>`;
        }
        
        const card = document.createElement('div');
        card.className = 'feedback-item-card';
        card.innerHTML = `
            <div class="feedback-header-info">
                <div class="feedback-meta">
                    <div class="feedback-avatar">${initials}</div>
                    <div class="feedback-details">
                        <h4>${item.name}</h4>
                        <p>${item.designation}</p>
                        <p>${item.institution}</p>
                    </div>
                </div>
                <div class="feedback-stars-display">${starsHTML}</div>
            </div>
            <p class="feedback-text">"${item.comments}"</p>
            <div class="feedback-time-stamp">${item.timestamp}</div>
        `;
        listContainer.appendChild(card);
    });
}

function submitFeedback(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('examiner-name');
    const designationInput = document.getElementById('examiner-designation');
    const institutionInput = document.getElementById('examiner-institution');
    const commentsInput = document.getElementById('examiner-comments');
    
    if (!nameInput || !designationInput || !institutionInput || !commentsInput) return;
    
    const name = nameInput.value.trim();
    const designation = designationInput.value.trim();
    const institution = institutionInput.value.trim();
    const comments = commentsInput.value.trim();
    
    if (!name || !designation || !institution || !comments) return;
    
    // Create localized timestamp
    const now = new Date();
    const options = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true };
    const timestamp = now.toLocaleDateString('en-US', options);
    
    const newFeedback = {
        id: 'fb-' + Date.now(),
        name,
        designation,
        institution,
        rating: currentRating,
        comments,
        timestamp
    };
    
    const feedbacks = getFeedbacks();
    feedbacks.unshift(newFeedback); // Prepend to the top
    localStorage.setItem('sppu_examiner_feedbacks', JSON.stringify(feedbacks));
    
    // Clear form
    nameInput.value = '';
    designationInput.value = '';
    institutionInput.value = '';
    commentsInput.value = '';
    setRating(5); // Reset to 5 stars
    
    // Re-render wall
    renderFeedbacks();
    
    // Smooth scroll down slightly inside container to highlight new feedback
    const container = document.getElementById('feedback-list-container');
    if (container) {
        container.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initial initialization
document.addEventListener('DOMContentLoaded', () => {
    setRating(5); // Select 5 stars initially
    renderFeedbacks();

    // Mobile hamburger navigation toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinksEl = document.getElementById('nav-links');
    if (hamburgerBtn && navLinksEl) {
        const closeMenu = () => {
            hamburgerBtn.classList.remove('open');
            navLinksEl.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        };
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = navLinksEl.classList.toggle('active');
            hamburgerBtn.classList.toggle('open', isOpen);
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        });
        navLinksEl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMenu();
                closeWelcomeToast();
            }
        });
    }

    // Keyboard activation for clickable project cover previews
    document.querySelectorAll('.project-cover-preview').forEach(el => {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                el.click();
            }
        });
    });
});

// Contact Form Handler (opens prefilled email client + bilingual status confirmation)
function handleContactSubmit(event) {
    event.preventDefault();
    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const msgEl = document.getElementById('contact-message');
    const statusEl = document.getElementById('contact-status');
    if (!nameEl || !emailEl || !msgEl || !statusEl) return;

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const message = msgEl.value.trim();

    if (!name || !email || !message) {
        statusEl.className = 'form-status-msg error';
        statusEl.style.display = 'block';
        statusEl.textContent = 'कृपया सर्व माहिती भरा. / Please fill in all fields.';
        return;
    }

    const subject = encodeURIComponent(`E-Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:haraderupali@gmail.com?subject=${subject}&body=${body}`;

    statusEl.className = 'form-status-msg';
    statusEl.style.display = 'block';
    statusEl.textContent = 'धन्यवाद! तुमचा ई-मेल अ‍ॅप उघडत आहे. / Thank you! Opening your email client with the message.';
    event.target.reset();
}


