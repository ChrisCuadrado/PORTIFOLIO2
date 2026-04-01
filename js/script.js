function showSection(sectionId) {
  const sections = [
    "home-section",
    "about-section",
    "resume-section",
    "projects-section",
    "contact-section",
  ];

  const sectionDisplay = {
    "home-section": "flex",
    "about-section": "block",
    "resume-section": "block",
    "projects-section": "block",
    "contact-section": "block",
  };

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      section.style.display = id === sectionId ? sectionDisplay[id] : "none";
    }
  });
  // Add 'active' to the clicked nav link
  // Find the nav link whose onclick calls showSection with the current sectionId
  document.querySelectorAll(".nav-list a").forEach((link) => {
    if (
      link.getAttribute("onclick") &&
      link.getAttribute("onclick").includes(sectionId)
    ) {
      link.classList.add("active");
    }
  });
}
// Remove 'active' from all nav links
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.classList.remove("active");
});
window.onload = function () {
  showSection("home-section");
};
// Save scroll position and page before navigation
window.addEventListener("beforeunload", function () {
  sessionStorage.setItem("scrollPos", window.scrollY);
  sessionStorage.setItem("scrollPage", window.location.pathname);
});

// Restore only if on the same page
window.addEventListener("load", function () {
  const scrollPage = sessionStorage.getItem("scrollPage");
  const scrollPos = sessionStorage.getItem("scrollPos");
  if (scrollPage === window.location.pathname && scrollPos !== null) {
    window.scrollTo(0, parseInt(scrollPos, 10));
  }
});
