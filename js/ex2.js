const displayText400 = () => {
    const level400Courses = document.querySelectorAll('.400level');
    level400Courses.forEach(course => {
        console.log(course.textContent.trim());
    });
};

displayText400();