const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
});

const io = new IntersectionObserver(es => {
    es.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 70);
            io.unobserve(e.target);
        }
    });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const counters = document.querySelectorAll('[data-count]');

const cio = new IntersectionObserver(es => {
    es.forEach(e => {
        if (!e.isIntersecting) return;

        const el = e.target;
        const t = +el.dataset.count;
        let n = 0;
        const s = t / 70;

        const x = setInterval(() => {
            n += s;

            if (n >= t) {
                n = t;
                clearInterval(x);
            }

            el.textContent = Math.floor(n).toLocaleString('en-IN') + '+';
        }, 18);

        cio.unobserve(el);
    });
}, { threshold: .5 });

counters.forEach(c => cio.observe(c));

const slider = document.querySelector('.slider');

if (slider) {
    const slides = slider.querySelector('.slides');
    const total = slider.querySelectorAll('.slide').length;
    const dots = slider.querySelectorAll('.dot');

    let i = 0;
    let t;

    const go = n => {
        i = (n + total) % total;
        slides.style.transform = `translateX(-${i * 100}%)`;

        dots.forEach((d, j) => {
            d.classList.toggle('active', j === i);
        });
    };

    const auto = () => {
        t = setInterval(() => go(i + 1), 5000);
    };

    slider.querySelector('.next').onclick = () => {
        clearInterval(t);
        go(i + 1);
        auto();
    };

    slider.querySelector('.prev').onclick = () => {
        clearInterval(t);
        go(i - 1);
        auto();
    };

    dots.forEach((d, j) => {
        d.onclick = () => {
            clearInterval(t);
            go(j);
            auto();
        };
    });

    auto();
}

const courses = [
    ["JEE Main Preparation 2027", "Complete Physics, Chemistry and Mathematics preparation with PYQs, mock tests and doubt support.", "JEE", 18, 320, "₹8,999", "₹12,999", "photo-1522202176988-66273c2fd55f", "Aarav Sharma"],
    ["JEE Advanced Preparation", "Advanced problem-solving, conceptual depth and rank-focused practice for top engineering aspirants.", "JEE", 20, 360, "₹10,999", "₹15,999", "photo-1516321318423-f06f85e504b3", "Ishan Verma"],
    ["NEET Target 2027", "Full NEET syllabus coverage with NCERT mastery, weekly tests and medical entrance strategy.", "NEET", 22, 400, "₹9,499", "₹13,999", "photo-1576091160399-112ba8d25d1f", "Dr. Meera Nair"],
    ["NEET Biology Masterclass", "NCERT-focused Biology with diagrams, mnemonics, previous-year questions and revision notes.", "NEET", 10, 180, "₹3,499", "₹5,499", "photo-1532187863486-abf9dbad1b69", "Dr. Kavya Rao"],
    ["NEET Physics", "Mechanics to Modern Physics with numerical practice, derivations and exam-oriented shortcuts.", "NEET", 14, 260, "₹4,999", "₹7,999", "photo-1636466497217-26a8cbeaf0aa", "Rohan Mehta"],
    ["NEET Chemistry", "Physical, Organic and Inorganic Chemistry with reaction maps, NCERT lines and MCQ drills.", "NEET", 15, 280, "₹4,999", "₹7,499", "photo-1532094349884-543bc11b234e", "Ananya Iyer"],
    ["Class 9 Foundation", "Strong academic foundation in Maths and Science with concept-first teaching and practice.", "Foundation", 12, 220, "₹2,999", "₹4,999", "photo-1503676260728-1c00da094a0b", "Priya Menon"],
    ["Class 10 CBSE", "Complete CBSE Class 10 preparation with chapter notes, sample papers and board exam guidance.", "School", 14, 260, "₹3,999", "₹6,499", "photo-1523050854058-8df90110c9f1", "Vikram Singh"],
    ["Class 11 Science", "Physics, Chemistry, Biology and Maths foundation for school exams and competitive preparation.", "School", 18, 340, "₹5,999", "₹8,999", "photo-1523240795612-9a054b0db644", "Neha Kapoor"],
    ["Class 12 Science", "Board-oriented complete Science course with revision, numericals, diagrams and previous papers.", "School", 18, 360, "₹6,499", "₹9,999", "photo-1524995997946-a1c2e315a42f", "Arjun Patel"],
    ["Mathematics Masterclass", "Algebra to calculus with visual explanations, shortcuts, worksheets and weekly problem sets.", "Maths", 16, 300, "₹4,499", "₹6,999", "photo-1509228468518-180dd4864904", "Rahul Desai"],
    ["Physics Complete Course", "Learn mechanics, optics, electricity and modern physics through experiments and real examples.", "Physics", 18, 330, "₹5,499", "₹8,499", "photo-1451187580459-43490279c0fa", "Rohan Mehta"],
    ["Chemistry Complete Course", "Master reactions, equations, periodic trends and laboratory concepts with visual learning.", "Chemistry", 16, 310, "₹4,999", "₹7,999", "photo-1603123853879-1a0e0d1c3d1b", "Ananya Iyer"],
    ["Biology Complete Course", "Cell biology to human physiology with diagrams, mnemonics, quizzes and NCERT coverage.", "Biology", 15, 290, "₹4,499", "₹6,999", "photo-1532187863486-abf9dbad1b69", "Dr. Kavya Rao"],
    ["UPSC Foundation", "Polity, history, geography, economy and current affairs foundation for civil services aspirants.", "UPSC", 20, 380, "₹7,999", "₹11,999", "photo-1529107386315-e1a2ed48a620", "Sanya Gupta"],
    ["English Communication", "Improve grammar, speaking, writing and interview confidence with practical English lessons.", "Skills", 8, 120, "₹1,999", "₹3,499", "photo-1456513080510-7bf3a84b82f8", "Priya Menon"],
    ["Coding for Beginners", "Learn programming logic, Python basics and problem-solving through hands-on projects.", "Coding", 12, 200, "₹3,499", "₹5,999", "photo-1461749280684-dccba630e2f6", "Aditya Roy"],
    ["Computer Science", "Python, databases, algorithms and computer fundamentals for school and beginner learners.", "Coding", 14, 240, "₹4,499", "₹6,999", "photo-1519389950473-47ba0277781c", "Aditya Roy"],
    ["Foundation Courses", "Build strong basics in Maths, Science and English for a confident academic journey.", "Foundation", 12, 230, "₹2,499", "₹4,499", "photo-1509062522246-375597792662", "Neha Kapoor"],
    ["Board Exam Preparation", "Chapter-wise revision, sample papers, answer-writing practice and exam strategy for boards.", "School", 10, 180, "₹2,999", "₹4,999", "photo-1434030216411-0b793f4b4173", "Vikram Singh"]
];

const courseGrid = document.getElementById('courseGrid');

if (courseGrid) {
    courseGrid.innerHTML = courses.map(c => {
        const [t, d, cat, dur, l, p, o, img, te] = c;

        return `
            <article class="card course reveal" data-cat="${cat}" data-title="${(t + ' ' + d).toLowerCase()}">
                <div class="card-img">
                    <img src="https://images.unsplash.com/${img}?auto=format&fit=crop&w=900&q=80" alt="${t}">
                    <span class="tag">${cat}</span>
                </div>

                <div class="card-body">
                    <h3>${t}</h3>
                    <p>${d}</p>

                    <div class="instructor">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="${te}">
                        <div>
                            <b>${te}</b>
                            <small>Expert Educator</small>
                        </div>
                    </div>

                    <div class="meta">
                        <span>⏱ ${dur} months</span>
                        <span>📚 ${l} lessons</span>
                        <span>🎓 Certificate</span>
                    </div>

                    <div class="course-foot">
                        <div class="price">
                            ${p}
                            <small>${o}</small>
                        </div>
                        <a class="btn btn-primary" href="login.html">View Course</a>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    const chips = document.querySelectorAll('.chip');
    const search = document.getElementById('courseSearch');

    const filter = () => {
        const cat = document.querySelector('.chip.active')?.dataset.cat || 'All';
        const q = (search?.value || '').toLowerCase();

        document.querySelectorAll('.course').forEach(c => {
            c.style.display =
                ((cat === 'All' || c.dataset.cat === cat) && c.dataset.title.includes(q))
                    ? ''
                    : 'none';
        });
    };

    chips.forEach(c => {
        c.onclick = () => {
            chips.forEach(x => x.classList.remove('active'));
            c.classList.add('active');
            filter();
        };
    });

    search?.addEventListener('input', filter);

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

const tests = [
    ["JEE Main Test Series", "Full-syllabus mock tests designed on the latest JEE Main pattern with detailed solutions.", "JEE", 18, 90, 300, "photo-1516321318423-f06f85e504b3"],
    ["JEE Advanced Test Series", "Challenging multi-concept problems for Advanced-level accuracy and speed.", "JEE", 12, 180, 240, "photo-1451187580459-43490279c0fa"],
    ["NEET Test Series", "NEET-pattern tests covering Physics, Chemistry, Botany and Zoology with rank analysis.", "NEET", 20, 180, 720, "photo-1576091160399-112ba8d25d1f"],
    ["NEET Biology Test Series", "NCERT-based Biology tests with assertion-reason and diagram-based questions.", "NEET", 15, 60, 180, "photo-1532187863486-abf9dbad1b69"],
    ["Foundation Test Series", "School-level Maths and Science assessments to strengthen fundamentals early.", "Foundation", 12, 45, 150, "photo-1503676260728-1c00da094a0b"],
    ["UPSC Practice Tests", "Prelims-oriented GS and CSAT practice with detailed explanations and current affairs.", "UPSC", 16, 120, 200, "photo-1529107386315-e1a2ed48a620"],
    ["Physics Subject Tests", "Chapter-wise Physics tests from mechanics to modern physics with instant analysis.", "Physics", 10, 60, 150, "photo-1636466497217-26a8cbeaf0aa"],
    ["Chemistry Subject Tests", "Physical, Organic and Inorganic Chemistry practice tests with reaction-based questions.", "Chemistry", 10, 60, 150, "photo-1532094349884-543bc11b234e"],
    ["Maths Test Series", "Topic-wise and full-length Maths tests for JEE, boards and foundation learners.", "Maths", 12, 90, 180, "photo-1509228468518-180dd4864904"]
];

const testGrid = document.getElementById('testGrid');

if (testGrid) {
    testGrid.innerHTML = tests.map(t => {
        const [ti, d, cat, dur, min, q, img] = t;

        return `
            <article class="card reveal" data-cat="${cat}">
                <div class="card-img">
                    <img src="https://images.unsplash.com/${img}?auto=format&fit=crop&w=900&q=80" alt="${ti}">
                    <span class="tag">${cat}</span>
                </div>

                <div class="card-body">
                    <h3>${ti}</h3>
                    <p>${d}</p>

                    <div class="meta">
                        <span>⏱ ${dur} tests</span>
                        <span>🕒 ${min} min</span>
                        <span>📝 ${q} questions</span>
                    </div>

                    <a class="btn btn-primary" href="login.html">Start Test</a>
                </div>
            </article>
        `;
    }).join('');

    document.querySelectorAll('.chip').forEach(c => {
        c.onclick = () => {
            document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
            c.classList.add('active');

            const cat = c.dataset.cat;

            document.querySelectorAll('#testGrid .card').forEach(x => {
                x.style.display = (cat === 'All' || x.dataset.cat === cat) ? '' : 'none';
            });
        };
    });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

const materials = [
    ["Physics Notes — Mechanics", "Motion, laws of motion, work, energy and rotational motion in concise revision notes.", "Physics", "PDF · 48 pages", "photo-1636466497217-26a8cbeaf0aa"],
    ["Physics Notes — Optics", "Ray optics, wave optics, lenses, mirrors and optical instruments explained simply.", "Physics", "PDF · 36 pages", "photo-1451187580459-43490279c0fa"],
    ["Chemistry Notes — Organic", "Reaction mechanisms, named reactions, conversions and important organic formulas.", "Chemistry", "PDF · 52 pages", "photo-1532094349884-543bc11b234e"],
    ["Chemistry Notes — Inorganic", "Periodic table, coordination compounds, metallurgy and key inorganic reactions.", "Chemistry", "PDF · 44 pages", "photo-1603123853879-1a0e0d1c3d1b"],
    ["Biology Notes — Human Physiology", "Digestion, respiration, circulation, excretion and neural control with labelled diagrams.", "Biology", "PDF · 60 pages", "photo-1532187863486-abf9dbad1b69"],
    ["Biology Notes — Genetics", "Principles of inheritance, molecular basis of inheritance and evolution notes.", "Biology", "PDF · 40 pages", "photo-1576091160399-112ba8d25d1f"],
    ["Maths Notes — Calculus", "Limits, continuity, differentiation, integration and applications with solved examples.", "Maths", "PDF · 56 pages", "photo-1509228468518-180dd4864904"],
    ["Maths Notes — Algebra", "Quadratic equations, sequences, complex numbers, matrices and probability formulas.", "Maths", "PDF · 42 pages", "photo-1518137414407-9dfdece7f0b0"],
    ["Chapter-wise Study Material", "Complete chapter summaries, formula sheets, important questions and revision planners.", "All Subjects", "PDF · 120 pages", "photo-1524995997946-a1c2e315a42f"],
    ["Board Exam Revision Pack", "Quick revision notes, sample papers, marking schemes and last-minute formula sheets.", "School", "PDF · 80 pages", "photo-1434030216411-0b793f4b4173"]
];

const materialGrid = document.getElementById('materialGrid');

if (materialGrid) {
    materialGrid.innerHTML = materials.map(m => {
        const [ti, d, cat, pg, img] = m;

        return `
            <article class="material reveal" data-cat="${cat}">
                <div class="pdf">
                    PDF<br>
                    ${pg.split(' · ')[1]}
                </div>

                <div>
                    <span class="tag" style="position:static;display:inline-block;margin-bottom:8px">${cat}</span>
                    <h3>${ti}</h3>
                    <p>${d}</p>

                    <div class="meta">
                        <span>📄 ${pg}</span>
                        <span>⬇ Free download</span>
                    </div>

                    <a class="btn btn-primary" href="login.html">Download Notes</a>
                </div>
            </article>
        `;
    }).join('');

    document.querySelectorAll('.chip').forEach(c => {
        c.onclick = () => {
            document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
            c.classList.add('active');

            const cat = c.dataset.cat;

            document.querySelectorAll('#materialGrid .material').forEach(x => {
                x.style.display = (cat === 'All' || x.dataset.cat === cat) ? '' : 'none';
            });
        };
    });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// Password toggles
document.querySelectorAll('.toggle-pass').forEach(b => {
    b.addEventListener('click', () => {
        const i = document.getElementById(b.dataset.target);

        i.type = i.type === 'password' ? 'text' : 'password';
        b.textContent = i.type === 'password' ? '👁' : '🙈';
    });
});

// Login validation
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', e => {
        e.preventDefault();

        const email = loginForm.email;
        const password = loginForm.password;
        const msg = document.getElementById('loginMsg');

        let ok = true;

        const set = (f, m) => {
            f.closest('.field').classList.add('error');
            f.closest('.field').querySelector('.error-text').textContent = m;
            ok = false;
        };

        document.querySelectorAll('#loginForm .field').forEach(f => {
            f.classList.remove('error');
        });

        msg.className = 'msg';

        if (!email.value.trim()) {
            set(email, 'Email is required.');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
            set(email, 'Please enter a valid email address.');
        }

        if (!password.value) {
            set(password, 'Password is required.');
        } else if (password.value.length < 8) {
            set(password, 'Password must be at least 8 characters.');
        }

        if (ok) {
            msg.className = 'msg success';
            msg.textContent = '✅ Login successful! Redirecting to your dashboard...';

            setTimeout(() => loginForm.reset(), 1800);
        } else {
            msg.className = 'msg error';
            msg.textContent = '⚠ Please correct the highlighted fields.';
        }
    });
}

// Signup validation
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', e => {
        e.preventDefault();

        const f = signupForm;
        const msg = document.getElementById('signupMsg');

        let ok = true;

        const set = (el, m) => {
            el.closest('.field').classList.add('error');
            el.closest('.field').querySelector('.error-text').textContent = m;
            ok = false;
        };

        document.querySelectorAll('#signupForm .field').forEach(x => {
            x.classList.remove('error');
        });

        msg.className = 'msg';

        if (!f.fullname.value.trim()) {
            set(f.fullname, 'Full name is required.');
        }

        if (!f.email.value.trim()) {
            set(f.email, 'Email is required.');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) {
            set(f.email, 'Please enter a valid email address.');
        }

        if (!f.phone.value.trim()) {
            set(f.phone, 'Phone number is required.');
        } else if (!/^[6-9]\d{9}$/.test(f.phone.value.trim())) {
            set(f.phone, 'Enter a valid 10-digit Indian mobile number.');
        }

        if (!f.course.value) {
            set(f.course, 'Please select your class or course.');
        }

        if (!f.password.value) {
            set(f.password, 'Password is required.');
        } else if (
            f.password.value.length < 8 ||
            !/[A-Za-z]/.test(f.password.value) ||
            !/\d/.test(f.password.value)
        ) {
            set(f.password, 'Use at least 8 characters with letters and numbers.');
        }

        if (!f.confirm.value) {
            set(f.confirm, 'Please confirm your password.');
        } else if (f.confirm.value !== f.password.value) {
            set(f.confirm, 'Passwords do not match.');
        }

        if (ok) {
            msg.className = 'msg success';
            msg.textContent = '🎉 Account created successfully! You can now sign in.';

            setTimeout(() => window.location.href = 'login.html', 1800);
        } else {
            msg.className = 'msg error';
            msg.textContent = '⚠ Please correct the highlighted fields.';
        }
    });
}