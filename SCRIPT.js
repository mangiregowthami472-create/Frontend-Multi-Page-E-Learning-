function getCourses() {
    let data = JSON.parse(localStorage.getItem("courses"));

    if (!data) {
        data = {
            html: 0,
            css: 0,
            js: 0,
            python: 0,
            java: 0,
            sql: 0
        };
        localStorage.setItem("courses", JSON.stringify(data));
    }

    return data;
}
function openCourse(course) {
    const links = {
        html: "https://www.geeksforgeeks.org/html-tutorial/",
        css: "https://www.geeksforgeeks.org/css-tutorial/",
        js: "https://www.geeksforgeeks.org/javascript-tutorial/",
        python: "https://www.geeksforgeeks.org/python-programming-language/",
        java: "https://www.geeksforgeeks.org/java/",
        sql: "https://www.geeksforgeeks.org/sql-tutorial/"
    };

    let data = getCourses();

    if (data[course] < 100) {
        data[course] += 10; // increase progress
    }

    localStorage.setItem("courses", JSON.stringify(data));

    window.open(links[course], "_blank");
}
document.addEventListener('DOMContentLoaded', function () {
    let data = JSON.parse(localStorage.getItem("courses")) || {};

    const courseKeys = ["html", "css", "js", "python", "java", "sql"];

    document.querySelectorAll('.course-card').forEach((card, i) => {
        let progress = data[courseKeys[i]] || 0;

        card.querySelector('progress').value = progress;

        card.querySelector('span').textContent =
            progress === 100 ? "✅ Completed" : progress + "% Complete";
    });
});
const coursesData = {
    "web-development": {
        id: "web-development",
        title: "Web Development Fundamentals",
        lessons: ["HTML Basics", "CSS Styling", "JavaScript Essentials", "Responsive Design"],
        completed: false,
        progress: 75
    },
    "javascript": {
        id: "javascript",
        title: "Advanced JavaScript",
        lessons: ["ES6 Features", "Async Programming", "DOM Manipulation", "APIs & Fetch"],
        completed: false,
        progress: 40
    },

};
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initStorage();
    updateActiveNav();
    initBreadcrumb();
});
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === currentPage);
    });
}
function initBreadcrumb() {
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
        const path = window.location.pathname.split('/').pop().replace('.html', '');
        const pages = {
            'dashboard': ['Home', 'Dashboard'],
            'courses': ['Home', 'Courses'],
            'quiz': ['Home', 'Courses', 'Quiz'],
            'profile': ['Home', 'Profile']
        };
        breadcrumb.innerHTML = pages[path]?.map((page, i) => 
            i === pages[path].length - 1 ? 
            `<span>${page}</span>` : 
            `<a href="${i === 0 ? 'dashboard.html' : page + '.html'}">${page}</a> > `
        ).join('') || '';
    }
}

function saveCourseProgress(courseId, progress) {
    const userData = JSON.parse(localStorage.getItem('eLearningUser'));
    if (!userData.completedCourses.includes(courseId)) {
        coursesData[courseId].progress = progress;
    }
    localStorage.setItem('eLearningUser', JSON.stringify(userData));
}