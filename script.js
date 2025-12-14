function openProfileCreator() {
    const modal = document.getElementById('creator-modal');
    const modalTitle = document.getElementById('modal-title');

    document.getElementById('p-name').value = document.getElementById('display-name').innerText;
    document.getElementById('p-role').value = document.getElementById('display-role').innerText;
    document.getElementById('p-email').value = document.getElementById('display-email-link').innerText;
    document.getElementById('p-location').value = document.getElementById('display-location').innerText;
    document.getElementById('p-about').value = document.getElementById('display-about').innerText.trim();

    modalTitle.innerText = "Edit Your Profile";
    modal.style.display = 'flex';
}

function closeProfileCreator() {
    document.getElementById('creator-modal').style.display = 'none';
}

function handleProfileSubmission(event) {
    event.preventDefault();

    const name = document.getElementById('p-name').value;
    const role = document.getElementById('p-role').value;
    const university = document.getElementById('p-university').value;
    const specialization = document.getElementById('p-specialization').value;
    const skills = document.getElementById('p-skills').value;
    const email = document.getElementById('p-email').value;
    const location = document.getElementById('p-location').value;
    const about = document.getElementById('p-about').value;
    const projects = document.getElementById('p-projects').value;
    const projectFile = document.getElementById('p-project-file');

    // Update Personal Details
    if (name) document.getElementById('display-name').innerText = name;
    if (role) document.getElementById('display-role').innerText = role;
    if (university) document.getElementById('display-uni').innerText = university;
    if (specialization) document.getElementById('display-course').innerText = "BTECH (" + specialization + ") - Undergraduate Student";
    if (email) {
        const emailLink = document.getElementById('display-email-link');
        emailLink.innerText = email;
        emailLink.href = "mailto:" + email;
    }
    if (location) document.getElementById('display-location').innerText = location;
    if (about) document.getElementById('display-about').innerText = about;

    // Update Skills
    if (skills) {
        const skillsArr = skills.split(',');
        const skillsContainer = document.getElementById('display-skills');
        skillsContainer.innerHTML = '';
        skillsArr.forEach(skill => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.innerHTML = '<img src="https://cdn-icons-png.flaticon.com/512/1087/1087815.png" style="filter: invert(1); width:14px;"> ' + skill.trim();
            skillsContainer.appendChild(tag);
        });
    }

    // Handle New Project - Logic to clear and replace defaults
    if (projects.trim() !== "") {
        const projectList = document.getElementById('project-list');
        const projectSectionTitle = document.getElementById('project-section-title');

        // Update Title to User's Name
        projectSectionTitle.innerText = `Projects by ${name.split(' ')[0]}`;

        // Clear Raj's default projects
        projectList.innerHTML = '';

        const projectDiv = document.createElement('div');
        projectDiv.className = 'service-item';

        let projectImgSrc = "https://cdn-icons-png.flaticon.com/512/1087/1087815.png";

        const createCard = (imgSrc) => {
            projectDiv.innerHTML = `
                        <div class="icon"><img src="${imgSrc}" style="${imgSrc.includes('flaticon') ? 'filter: invert(1);' : ''} width:100%; height:100%; object-fit:cover; border-radius:5px;" alt="Project"></div>
                        <h3>New Project</h3>
                        <p>${projects}</p>
                    `;
            projectList.appendChild(projectDiv);
        };

        if (projectFile.files && projectFile.files[0]) {
            const reader = new FileReader();
            reader.onload = function (e) {
                createCard(e.target.result);
            };
            reader.readAsDataURL(projectFile.files[0]);
        } else {
            createCard(projectImgSrc);
        }
    }

    // Update Avatar
    const fileInput = document.getElementById('p-avatar');
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('display-avatar').src = e.target.result;
        };
        reader.readAsDataURL(fileInput.files[0]);
    }

    closeProfileCreator();
    enterPortfolio();
}

function enterPortfolio() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainWrapper = document.querySelector('.main-wrapper');
    const container = document.getElementById('portfolio-container');

    welcomeScreen.style.opacity = '0';
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        mainWrapper.style.display = 'flex';
        setTimeout(() => {
            mainWrapper.style.opacity = '1';
            container.classList.add('trigger-animations');
        }, 50);
    }, 600);
}

function revealProjects() {
    const hiddenProjects = document.querySelectorAll('.hidden-project');
    const viewMoreBtn = document.querySelector('.view-more-card');
    viewMoreBtn.style.display = 'none';
    hiddenProjects.forEach(project => {
        project.style.display = 'flex';
        project.style.opacity = '0';
        project.style.transform = 'translateY(20px)';
        setTimeout(() => {
            project.style.transition = 'all 0.5s ease';
            project.style.opacity = '1';
            project.style.transform = 'translateY(0)';
        }, 50);
    });
}

function showComingSoon() {
    document.getElementById('comingSoonModal').style.display = 'flex';
}

function closeComingSoon() {
    document.getElementById('comingSoonModal').style.display = 'none';
}

function shareProfile() {
    const profileUrl = window.location.href;
    if (navigator.share) {
        navigator.share({
            title: 'Check out my BCA Launchpad Profile!',
            text: 'I have built my professional profile on BCA Launchpad. Take a look!',
            url: profileUrl
        }).catch(console.error);
    } else {
        // Fallback for desktop
        navigator.clipboard.writeText(profileUrl).then(() => {
            alert("Profile Link Copied to Clipboard!");
        });
    }
}

window.onclick = function (event) {
    const csModal = document.getElementById('comingSoonModal');
    const cModal = document.getElementById('creator-modal');
    if (event.target == csModal) csModal.style.display = "none";
    if (event.target == cModal) cModal.style.display = "none";
}