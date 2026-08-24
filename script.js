document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       INTRO SCREEN
       INTRO STAYS ALONE FOR ABOUT 5 SECONDS
    ===================================================== */

    const introScreen =
        document.getElementById("introScreen");

    setTimeout(() => {

        if (introScreen) {

            introScreen.classList.add("hidden");

        }

    }, 5000);


    /* =====================================================
       BOOK APPOINTMENT CTA
    ===================================================== */

    const bookAppointmentButton =
        document.getElementById(
            "bookAppointmentButton"
        );

    if (bookAppointmentButton) {

        bookAppointmentButton.addEventListener(
            "click",
            () => {

                document
                    .getElementById("services")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    }


    /* =====================================================
       CATEGORY ACCORDIONS
    ===================================================== */

    const categoryButtons =
        document.querySelectorAll(
            ".category-button"
        );

    categoryButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const categoryId =
                    button.dataset.category;

                const categoryCard =
                    button.closest(
                        ".service-category-card"
                    );

                const isAlreadyOpen =
                    categoryCard.classList.contains(
                        "active"
                    );


                /* Close every category */

                document
                    .querySelectorAll(
                        ".service-category-card"
                    )
                    .forEach(card => {

                        card.classList.remove(
                            "active"
                        );

                    });


                /* Open selected category */

                if (!isAlreadyOpen) {

                    categoryCard.classList.add(
                        "active"
                    );

                }

            }
        );

    });


    /* =====================================================
       BOOKING ELEMENTS
    ===================================================== */

    const bookingModal =
        document.getElementById(
            "bookingModal"
        );

    const modalOverlay =
        document.getElementById(
            "modalOverlay"
        );

    const closeModal =
        document.getElementById(
            "closeModal"
        );


    const calendarStep =
        document.getElementById(
            "calendarStep"
        );

    const timeStep =
        document.getElementById(
            "timeStep"
        );

    const detailsStep =
        document.getElementById(
            "detailsStep"
        );

    const successStep =
        document.getElementById(
            "successStep"
        );


    const calendarGrid =
        document.getElementById(
            "calendarGrid"
        );

    const calendarMonth =
        document.getElementById(
            "calendarMonth"
        );


    const previousMonth =
        document.getElementById(
            "previousMonth"
        );

    const nextMonth =
        document.getElementById(
            "nextMonth"
        );


    const timeSlots =
        document.getElementById(
            "timeSlots"
        );


    const selectedDate =
        document.getElementById(
            "selectedDate"
        );


    const selectedServiceInfo =
        document.getElementById(
            "selectedServiceInfo"
        );


    const bookingSummary =
        document.getElementById(
            "bookingSummary"
        );


    const backToCalendar =
        document.getElementById(
            "backToCalendar"
        );


    const backToTimes =
        document.getElementById(
            "backToTimes"
        );


    const bookingForm =
        document.getElementById(
            "bookingForm"
        );


    const payButton =
        document.getElementById(
            "payButton"
        );


    const whatsappButton =
        document.getElementById(
            "whatsappButton"
        );


    /* =====================================================
       BOOKING DATA
    ===================================================== */

    let selectedService = null;

    let selectedDateValue = null;

    let selectedTime = null;


    let currentMonth =
        new Date().getMonth();

    let currentYear =
        new Date().getFullYear();


    /* =====================================================
       BUSINESS SETTINGS
    ===================================================== */

    const DEPOSIT_AMOUNT = 150;


    const WHATSAPP_NUMBER =
        "27781265828";


    /*
       IMPORTANT:

       Replace this with the real Paystack
       PUBLIC key.

       NEVER put the SECRET KEY here.
    */

    

    const PAYSTACK_PUBLIC_KEY =
    "pk_test_d34b7a0c08b77872940e69a8f98763c8afe3efee";

    /* =====================================================
       DISPLAY USD
    ===================================================== */

    const USD_RATE = 18;


    function zarToUsd(amount) {

        return (
            amount / USD_RATE
        ).toFixed(2);

    }


    /* =====================================================
       SERVICES
    ===================================================== */

    const services = {

        "Brow Lamination": {

            price: 300,

            duration:
                "35 minutes",

            category:
                "Brow Procedures"

        },


        "Brow Tint": {

            price: 200,

            duration:
                "35 minutes",

            category:
                "Brow Procedures"

        },


        "Brow Lamination & Tint": {

            price: 500,

            duration:
                "1 hr 30 minutes",

            category:
                "Brow Procedures"

        },


        "Brow Shaping": {

            price: 100,

            duration:
                "30 minutes",

            category:
                "Brow Procedures"

        },


        "Classic Lashes": {

            price: 350,

            duration:
                "1 hr",

            category:
                "Lash Extensions"

        },


        "Customized Classic Set": {

            price: 400,

            duration:
                "1 hr",

            category:
                "Lash Extensions"

        },


        "Hybrid Lashes": {

            price: 650,

            duration:
                "2–2 hrs 30 minutes",

            category:
                "Lash Extensions"

        },


        "Volume Lashes": {

            price: 850,

            duration:
                "2 hrs 30 minutes–3 hrs",

            category:
                "Lash Extensions"

        },


        "Mega Volume Lashes": {

            price: 1000,

            duration:
                "3 hrs",

            category:
                "Lash Extensions"

        },


        "Bottom Lashes": {

            price: 200,

            duration:
                "15 minutes",

            category:
                "Lash Extensions"

        },


        "Wispy Add-on": {

            price: 50,

            duration:
                "Add-on",

            category:
                "Lash Extensions"

        },


        "Lash Lift": {

            price: 300,

            duration:
                "35 minutes",

            category:
                "Lash Procedures"

        },


        "Lash Tint": {

            price: 200,

            duration:
                "35 minutes",

            category:
                "Lash Procedures"

        },


        "Lash Lift & Tint": {

            price: 500,

            duration:
                "1 hr 30 minutes",

            category:
                "Lash Procedures"

        },


        "Lash Removal": {

            price: 100,

            duration:
                "30 minutes",

            category:
                "Add-ons"

        }

    };


    /* =====================================================
       AVAILABLE APPOINTMENT TIMES
    ===================================================== */

    const appointmentTimes = [

        "09:00",

        "12:30",

        "16:00"

    ];


    /* =====================================================
       BOOKED SLOTS
    ===================================================== */

    /*
       Add bookings here for now.

       Example:

       "2026-09-03": [
           "09:00",
           "12:30"
       ]

    */

    const bookedSlots = {


    };


    /* =====================================================
       SERVICE SELECTION
    ===================================================== */

    const serviceOptions =
        document.querySelectorAll(
            ".service-option"
        );


    serviceOptions.forEach(option => {

        option.addEventListener(
            "click",
            () => {

                const serviceName =
                    option.dataset.service;


                const serviceData =
                    services[serviceName];


                if (!serviceData) {

                    console.error(
                        "Service not found:",
                        serviceName
                    );

                    return;

                }


                selectedService = {

                    name:
                        serviceName,

                    price:
                        serviceData.price,

                    duration:
                        serviceData.duration,

                    category:
                        serviceData.category

                };


                selectedServiceInfo.textContent =
                    `${selectedService.name} • ${selectedService.duration} • R${selectedService.price} / $${zarToUsd(selectedService.price)}`;


                openBooking();

            }
        );

    });


    /* =====================================================
       OPEN BOOKING
    ===================================================== */

    function openBooking() {

        bookingModal.classList.remove(
            "hidden"
        );

        document.body.style.overflow =
            "hidden";


        showStep(calendarStep);

        renderCalendar();

    }


    /* =====================================================
       CLOSE BOOKING
    ===================================================== */

    function closeBooking() {

        bookingModal.classList.add(
            "hidden"
        );

        document.body.style.overflow =
            "";

    }


    if (closeModal) {

        closeModal.addEventListener(
            "click",
            closeBooking
        );

    }


    if (modalOverlay) {

        modalOverlay.addEventListener(
            "click",
            closeBooking
        );

    }


    /* =====================================================
       SHOW STEP
    ===================================================== */

    function showStep(step) {

        calendarStep.classList.add(
            "hidden"
        );

        timeStep.classList.add(
            "hidden"
        );

        detailsStep.classList.add(
            "hidden"
        );

        successStep.classList.add(
            "hidden"
        );


        step.classList.remove(
            "hidden"
        );

    }


    /* =====================================================
       CALENDAR
    ===================================================== */

    function renderCalendar() {

        calendarGrid.innerHTML =
            "";


        const firstDay =
            new Date(
                currentYear,
                currentMonth,
                1
            ).getDay();


        const daysInMonth =
            new Date(
                currentYear,
                currentMonth + 1,
                0
            ).getDate();


        const monthName =
            new Date(
                currentYear,
                currentMonth
            ).toLocaleString(
                "en-ZA",
                {
                    month: "long"
                }
            );


        calendarMonth.textContent =
            `${monthName} ${currentYear}`;


        /* Empty spaces */

        for (
            let i = 0;
            i < firstDay;
            i++
        ) {

            const empty =
                document.createElement(
                    "div"
                );

            calendarGrid.appendChild(
                empty
            );

        }


        /* Today's date */

        const today =
            new Date();


        today.setHours(
            0,
            0,
            0,
            0
        );


        /* Dates */

        for (
            let day = 1;
            day <= daysInMonth;
            day++
        ) {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.textContent =
                day;


            const date =
                new Date(
                    currentYear,
                    currentMonth,
                    day
                );


            date.setHours(
                0,
                0,
                0,
                0
            );


            const isoDate =
                formatDate(date);


            /* Today */

            if (
                date.getTime() ===
                today.getTime()
            ) {

                button.classList.add(
                    "today"
                );

            }


            /* Past dates */

            if (
                date < today
            ) {

                button.disabled =
                    true;

            }


            /* Sundays unavailable */

            if (
                date.getDay() === 0
            ) {

                button.disabled =
                    true;

            }


            /* Click */

            button.addEventListener(
                "click",
                () => {

                    selectedDateValue =
                        isoDate;

                    showTimeSlots(
                        date
                    );

                }
            );


            calendarGrid.appendChild(
                button
            );

        }

    }


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    function formatDate(date) {

        const year =
            date.getFullYear();


        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");


        const day =
            String(
                date.getDate()
            ).padStart(2, "0");


        return `${year}-${month}-${day}`;

    }


    /* =====================================================
       CALENDAR NAVIGATION
    ===================================================== */

    previousMonth.addEventListener(
        "click",
        () => {

            currentMonth--;


            if (
                currentMonth < 0
            ) {

                currentMonth = 11;

                currentYear--;

            }


            renderCalendar();

        }
    );


    nextMonth.addEventListener(
        "click",
        () => {

            currentMonth++;


            if (
                currentMonth > 11
            ) {

                currentMonth = 0;

                currentYear++;

            }


            renderCalendar();

        }
    );


    /* =====================================================
       AVAILABLE TIMES
    ===================================================== */

    function showTimeSlots(date) {

        showStep(timeStep);


        timeSlots.innerHTML =
            "";


        const formattedDate =
            date.toLocaleDateString(
                "en-ZA",
                {
                    weekday:
                        "long",

                    month:
                        "long",

                    day:
                        "numeric",

                    year:
                        "numeric"
                }
            );


        selectedDate.textContent =
            formattedDate;


        const booked =
            bookedSlots[
                selectedDateValue
            ] || [];


        appointmentTimes.forEach(
            time => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.textContent =
                    time;


                if (
                    booked.includes(
                        time
                    )
                ) {

                    button.classList.add(
                        "booked"
                    );

                    return;

                }


                button.addEventListener(
                    "click",
                    () => {

                        selectedTime =
                            time;

                        showDetails();

                    }
                );


                timeSlots.appendChild(
                    button
                );

            }
        );


        if (
            timeSlots.children.length === 0
        ) {

            const message =
                document.createElement(
                    "p"
                );


            message.textContent =
                "No appointments are available on this date.";


            message.style.color =
                "#927b82";


            timeSlots.appendChild(
                message
            );

        }

    }


    /* =====================================================
       DETAILS
    ===================================================== */

    function showDetails() {

        showStep(
            detailsStep
        );


        bookingSummary.textContent =
            `${selectedService.name} • ${formatBookingDate()} • ${selectedTime}`;

    }


    /* =====================================================
       FORMAT BOOKING DATE
    ===================================================== */

    function formatBookingDate() {

        const date =
            new Date(
                selectedDateValue +
                "T00:00:00"
            );


        return date.toLocaleDateString(
            "en-ZA",
            {
                weekday:
                    "long",

                day:
                    "numeric",

                month:
                    "long",

                year:
                    "numeric"
            }
        );

    }


    /* =====================================================
       BACK BUTTONS
    ===================================================== */

    backToCalendar.addEventListener(
        "click",
        () => {

            showStep(
                calendarStep
            );

        }
    );


    backToTimes.addEventListener(
        "click",
        () => {

            const date =
                new Date(
                    selectedDateValue +
                    "T00:00:00"
                );


            showTimeSlots(
                date
            );

        }
    );


    /* =====================================================
       PAYMENT
    ===================================================== */

    bookingForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document.getElementById(
                    "clientName"
                ).value.trim();


            const phone =
                document.getElementById(
                    "clientPhone"
                ).value.trim();


            const email =
                document.getElementById(
                    "clientEmail"
                ).value.trim();


            const note =
                document.getElementById(
                    "clientNote"
                ).value.trim();


            if (
                !name ||
                !phone ||
                !email
            ) {

                alert(
                    "Please complete all required fields."
                );

                return;

            }


            if (
                PAYSTACK_PUBLIC_KEY.includes(
                    "REPLACE"
                )
            ) {

                alert(
                    "Payment is not connected yet. Please add the Paystack public key."
                );

                return;

            }


            payButton.disabled =
                true;


            payButton.textContent =
                "Opening secure payment...";


            /* =================================================
               PAYSTACK
            ================================================= */

            const handler =
                PaystackPop.setup({

                    key:
                        PAYSTACK_PUBLIC_KEY,


                    email:
                        email,


                    amount:
                        DEPOSIT_AMOUNT * 100,


                    currency:
                        "ZAR",


                    metadata: {

                        custom_fields: [

                            {
                                display_name:
                                    "Client Name",

                                variable_name:
                                    "client_name",

                                value:
                                    name
                            },

                            {
                                display_name:
                                    "Phone",

                                variable_name:
                                    "client_phone",

                                value:
                                    phone
                            },

                            {
                                display_name:
                                    "Service",

                                variable_name:
                                    "service",

                                value:
                                    selectedService.name
                            },

                            {
                                display_name:
                                    "Service Price",

                                variable_name:
                                    "service_price",

                                value:
                                    `R${selectedService.price}`
                            },

                            {
                                display_name:
                                    "Appointment Date",

                                variable_name:
                                    "appointment_date",

                                value:
                                    selectedDateValue
                            },

                            {
                                display_name:
                                    "Appointment Time",

                                variable_name:
                                    "appointment_time",

                                value:
                                    selectedTime
                            }

                        ]

                    },


                    callback:
                        function(response) {

                            handleSuccessfulPayment(
                                response,
                                name,
                                phone,
                                email,
                                note
                            );

                        },


                    onClose:
                        function() {

                            payButton.disabled =
                                false;


                            payButton.textContent =
                                "Pay R150 Deposit";

                        }

                });


            handler.openIframe();

        }
    );


    /* =====================================================
       SUCCESSFUL PAYMENT
    ===================================================== */

    function handleSuccessfulPayment(
    response,
    name,
    phone,
    email,
    note
) {

    const reference = response.reference;

    // Heiress's studio address
    const ADDRESS = "shop11, Valley View Centre Craigavon, Sandton, 2055, Gauteng, ZA";

    // Send booking confirmation email
    emailjs.send(
        "service_bg09pkc",
        "template_sosv1g7",
        {
            name: name,
            email: email,
            service: selectedService.name,
            date: formatBookingDate(),
            time: selectedTime,
            address: ADDRESS
        }
    )
    .then(function () {

        console.log("Confirmation email sent!");

    })
    .catch(function (error) {

        console.error(
            "Email could not be sent:",
            error
        );

    });


    // WhatsApp confirmation
    const message =
        `Hello Stare by Heiress! 💗

I have paid my R150 booking deposit.

Name: ${name}
Phone: ${phone}
Email: ${email}

Service: ${selectedService.name}
Service Price: R${selectedService.price}
Duration: ${selectedService.duration}

Date: ${formatBookingDate()}
Time: ${selectedTime}

Payment Reference:
${reference}

Special Request:
${note || "None"}

Please confirm my appointment.`;


    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            message
        )}`;


    whatsappButton.href =
        whatsappURL;


    showStep(successStep);

});
