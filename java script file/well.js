
/* =========================================
   WELLNEST WEBSITE
   Complete JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. MOBILE NAVIGATION MENU
       ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navbar nav");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" &&
                navigation.classList.contains("open")) {

                navigation.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

                menuToggle.focus();

            }

        });

    }



    /* =====================================
       2. EVENTS CATEGORY FILTERS
       ===================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");

    const eventCards = document.querySelectorAll(
        "#event-list .event-card"
    );

    const calendarDays = document.querySelectorAll(".calendar-day");

    const resetCalendar = document.getElementById("reset-calendar");

    const filterStatus = document.getElementById("filter-status");

    const noEvents = document.getElementById("no-events");

    let selectedCategory = "all";

    let selectedDate = null;


    function filterEvents() {

        let visibleEvents = 0;

        eventCards.forEach(function (card) {

            const category = card.dataset.category;

            const date = card.dataset.date;

            const categoryMatches =
                selectedCategory === "all" ||
                category === selectedCategory;

            const dateMatches =
                selectedDate === null ||
                date === selectedDate;

            const shouldShow =
                categoryMatches && dateMatches;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleEvents++;
            }

        });


        if (filterStatus) {

            filterStatus.textContent =
                visibleEvents === 1
                    ? "Showing 1 event"
                    : "Showing " + visibleEvents + " events";

        }


        if (noEvents) {

            noEvents.hidden = visibleEvents !== 0;

        }

    }


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            filterEvents();

        });

    });



    /* =====================================
       3. INTERACTIVE EVENT CALENDAR
       ===================================== */

    calendarDays.forEach(function (day) {

        day.setAttribute("aria-pressed", "false");

        day.addEventListener("click", function () {

            const clickedDate = day.dataset.date;

            if (selectedDate === clickedDate) {

                selectedDate = null;

            } else {

                selectedDate = clickedDate;

            }


            calendarDays.forEach(function (item) {

                const isSelected =
                    item.dataset.date === selectedDate;

                item.classList.toggle("selected", isSelected);

                item.setAttribute("aria-pressed", isSelected);

            });

            filterEvents();

        });

    });


    if (resetCalendar) {

        resetCalendar.addEventListener("click", function () {

            selectedDate = null;

            calendarDays.forEach(function (day) {

                day.classList.remove("selected");

                day.setAttribute("aria-pressed", "false");

            });

            filterEvents();

        });

    }


    if (eventCards.length > 0) {

        filterEvents();

    }



    /* =====================================
       4. COMMUNITY ACTIVITY INFORMATION
       ===================================== */

    const activities = {

        yoga: {

            title: "Gentle community yoga",

            date: "Saturday 12 June 2027",

            time: "10:00–11:00",

            location: "Riverside Community Centre",

            image: "images/yoga.png",

            access: "Step-free access · Chair options"

        },

        walking: {

            title: "Walk, talk & connect",

            date: "Sunday 13 June 2027",

            time: "09:30–10:30",

            location: "Willow Park, main entrance",

            image: "images/walking.png",

            access: "Level route · Rest stops available"

        },

        family: {

            title: "Family grow-together day",

            date: "Saturday 19 June 2027",

            time: "11:00–12:30",

            location: "The Community Garden",

            image: "images/family.png",

            access: "Step-free paths · Accessible toilet"

        }

    };



    /* =====================================
       5. BOOKING PAGE FUNCTIONALITY
       ===================================== */

    const bookingPage = document.querySelector(".booking-page");

    if (bookingPage) {

        let currentStep = 1;

        let selectedActivity = "yoga";

        const bookingForm = document.getElementById("booking-form");

        const bookingLayout = document.getElementById("booking-layout");

        const bookingTitle = document.getElementById("booking-title");

        const stepDescription = document.getElementById("step-description");

        const progressSteps = document.querySelectorAll(".progress-step");

        const bookingSteps = document.querySelectorAll(".booking-step");

        const activityOptions = document.querySelectorAll(
            'input[name="selected-event"]'
        );

        const participants = document.getElementById("participants");

        const confirmButton = document.getElementById("confirm-booking");



        /* 6. HELPER FUNCTIONS */

        function updateText(id, value) {

            const element = document.getElementById(id);

            if (element) {

                element.textContent = value;

            }

        }


        function getValue(id) {

            const element = document.getElementById(id);

            return element ? element.value.trim() : "";

        }


        function participantLabel() {

            const number = participants ? participants.value : "1";

            return number === "1"
                ? "1 participant"
                : number + " participants";

        }



        /* 7. AUTOMATIC ACTIVITY SELECTION */

        const urlParameters = new URLSearchParams(
            window.location.search
        );

        const requestedActivity = urlParameters.get("event");

        if (
            requestedActivity &&
            Object.prototype.hasOwnProperty.call(
                activities,
                requestedActivity
            )
        ) {

            selectedActivity = requestedActivity;

        }


        activityOptions.forEach(function (option) {

            option.checked = option.value === selectedActivity;

            option.closest(".event-option").classList.toggle(
                "selected",
                option.checked
            );

        });



        /* 8. UPDATE ACTIVITY SUMMARY */

        function updateActivitySummary() {

            const activity = activities[selectedActivity];

            updateText("summary-title", activity.title);

            updateText("summary-date", activity.date);

            updateText("summary-time", activity.time);

            updateText("summary-location", activity.location);

            updateText("summary-access", activity.access);

            updateText("summary-participants", participantLabel());


            const summaryImage = document.getElementById(
                "summary-image"
            );

            if (summaryImage) {

                summaryImage.src = activity.image;

                summaryImage.alt = activity.title;

            }

        }


        activityOptions.forEach(function (option) {

            option.addEventListener("change", function () {

                if (option.checked) {

                    selectedActivity = option.value;

                }

                activityOptions.forEach(function (item) {

                    item.closest(".event-option").classList.toggle(
                        "selected",
                        item.checked
                    );

                });

                updateActivitySummary();

            });

        });


        if (participants) {

            participants.addEventListener(
                "change",
                updateActivitySummary
            );

        }



        /* 9. MOVE BETWEEN BOOKING STEPS */

        const stepInformation = {

            1: {

                title: "Book your place",

                description:
                    "Choose an activity that feels right for you."

            },

            2: {

                title: "Your details",

                description:
                    "A few details to complete your registration."

            },

            3: {

                title: "Review your booking",

                description:
                    "Make sure everything looks right."

            },

            4: {

                title: "Booking complete",

                description:
                    "Thank you for trying the WellNest booking experience."

            }

        };


        function showStep(step, moveFocus = true) {

            currentStep = step;


            bookingSteps.forEach(function (section) {

                section.hidden = section.id !== "step-" + step;

            });


            if (bookingLayout) {

                bookingLayout.hidden = step === 4;

            }


            progressSteps.forEach(function (item) {

                const number = Number(item.dataset.progress);

                item.classList.toggle(
                    "active",
                    number === step
                );

                item.classList.toggle(
                    "completed",
                    number < step
                );


                if (number === step) {

                    item.setAttribute("aria-current", "step");

                } else {

                    item.removeAttribute("aria-current");

                }


                const stepNumber = item.querySelector(".step-number");

                if (stepNumber) {

                    stepNumber.textContent =
                        number < step ? "✓" : number;

                }

            });


            if (bookingTitle) {

                bookingTitle.textContent =
                    stepInformation[step].title;

            }


            if (stepDescription) {

                stepDescription.textContent =
                    stepInformation[step].description;

            }


            updateActivitySummary();


            if (moveFocus) {

                window.scrollTo({
                    top: 0,
                    behavior: "instant"
                });

                if (bookingTitle) {

                    bookingTitle.setAttribute("tabindex", "-1");

                    bookingTitle.focus({
                        preventScroll: true
                    });

                }

            }

        }



        /* 10. CONTINUE BUTTONS */

        document.querySelectorAll("[data-next]").forEach(
            function (button) {

                button.addEventListener("click", function () {

                    const nextStep = Number(button.dataset.next);

                    if (currentStep === 1 && nextStep === 2) {

                        showStep(nextStep);

                    }

                });

            }
        );



        /* 11. BACK AND EDIT BUTTONS */

        document.querySelectorAll("[data-back]").forEach(
            function (button) {

                button.addEventListener("click", function () {

                    const previousStep = Number(button.dataset.back);

                    if (previousStep >= 1 &&
                        previousStep < currentStep) {

                        showStep(previousStep);

                    }

                });

            }
        );



        /* 12. BOOKING FORM VALIDATION */

        const fullName = document.getElementById("full-name");

        if (fullName) {

            fullName.addEventListener("input", function () {

                fullName.setCustomValidity("");

            });

        }


        if (bookingForm) {

            bookingForm.addEventListener("submit", function (event) {

                event.preventDefault();


                if (fullName && !fullName.value.trim()) {

                    fullName.setCustomValidity(
                        "Please enter your full name."
                    );

                }


                if (!bookingForm.reportValidity()) {

                    return;

                }


                updateReviewDetails();

                showStep(3);

            });

        }



        /* 13. UPDATE BOOKING REVIEW */

        function updateReviewDetails() {

            updateText(
                "review-name",
                getValue("full-name")
            );

            updateText(
                "review-email",
                getValue("email")
            );

            updateText(
                "review-phone",
                getValue("phone") || "Not provided"
            );

            updateText(
                "review-participants",
                participantLabel()
            );

            updateText(
                "review-access",
                getValue("access-requirements") || "None provided"
            );

        }



        /* 14. BOOKING CONFIRMATION */

        if (confirmButton) {

            confirmButton.addEventListener("click", function () {

                if (currentStep !== 3) {

                    return;

                }


                if (!bookingForm || !bookingForm.checkValidity()) {

                    showStep(2);

                    if (bookingForm) {
                        bookingForm.reportValidity();
                    }

                    return;

                }


                const activity = activities[selectedActivity];

                const name = getValue("full-name");

                const firstName = name.split(/\s+/)[0] || "friend";


                updateText(
                    "confirmation-name",
                    firstName
                );

                updateText(
                    "confirmation-event",
                    activity.title
                );

                updateText(
                    "confirmation-date",
                    activity.date
                );

                updateText(
                    "confirmation-time",
                    activity.time
                );

                updateText(
                    "confirmation-location",
                    activity.location
                );

                updateText(
                    "confirmation-participants",
                    participantLabel()
                );


                showStep(4);


                // Clear personal details after confirmation.

                bookingForm.reset();

                [
                    "review-name",
                    "review-email",
                    "review-phone",
                    "review-participants",
                    "review-access"
                ].forEach(function (id) {

                    updateText(id, "—");

                });

            });

        }



        /* 15. INITIALISE BOOKING PAGE */

        updateActivitySummary();

        showStep(1, false);

    }



    /* =====================================
       16. CONTACT FORM FUNCTIONALITY
       ===================================== */

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        const contactName = document.getElementById("contact-name");

        const contactMessage = document.getElementById(
            "contact-message"
        );


        [contactName, contactMessage].forEach(function (field) {

            if (field) {

                field.addEventListener("input", function () {

                    field.setCustomValidity("");

                });

            }

        });


        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();


            if (contactName && !contactName.value.trim()) {

                contactName.setCustomValidity(
                    "Please enter your full name."
                );

            }


            if (contactMessage && !contactMessage.value.trim()) {

                contactMessage.setCustomValidity(
                    "Please enter your message."
                );

            }


            if (!contactForm.reportValidity()) {

                return;

            }


            // Demonstration only.
            // No personal information is sent to a server.

            contactForm.reset();

            window.location.href = "thank-you.html";

        });

    }


    /* END OF WELLNEST JAVASCRIPT */

});
