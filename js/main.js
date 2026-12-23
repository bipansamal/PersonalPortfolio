
document.addEventListener("DOMContentLoaded", () => {

    // Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });


        // Close menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu with Escape key
        document.addEventListener("keydown", event => {

            if (event.key === "Escape" &&
                navLinks.classList.contains("open")) {

                closeMenu();
                menuToggle.focus();

            }

        });


        // Close menu if screen becomes desktop size
        window.addEventListener("resize", () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }


    // Project Filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const noProjects = document.getElementById("noProjects");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;
            let visibleProjects = 0;

            // Update active button
            filterButtons.forEach(filterButton => {

                const isActive = filterButton === button;

                filterButton.classList.toggle(
                    "active",
                    isActive
                );

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });


            // Filter projects
            projectCards.forEach(card => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    category === selectedFilter;

                card.hidden = !shouldShow;

                if (shouldShow) {
                    visibleProjects++;
                }

            });


            // Display message if no projects match
            if (noProjects) {
                noProjects.hidden = visibleProjects !== 0;
            }

        });

    });


    // Automatic Footer Year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});
