$(document).ready(function () {

    // AOS
    AOS.init();

    // OPEN MODAL + PACKAGE NAME
    window.openForm = function (packageName) {
        $("#formModal").fadeIn();
        $("#message").val("I am interested in: " + packageName);
    };

    // CLOSE MODAL
    $("#close").click(function () {
        $("#formModal").fadeOut();
        $("#grp-form")[0].reset();
    });

    // CLOSE ON OUTSIDE CLICK
    $("#formModal").click(function (e) {
        if (e.target.id === "formModal") {
            $(this).fadeOut();
            $("#grp-form")[0].reset();
        }
    });

    // FORM VALIDATION
    $("#grp-form").validate({
        rules: {
            name: {
                required: true,
                minlength: 3
            },
            email: {
                required: true,
                email: true
            },
            phone: {
                required: true,
                digits: true,
                minlength: 10,
                maxlength: 15
            },
            message: {
                required: true,
                minlength: 5
            }
        },

        messages: {
            name: {
                required: "Please enter your name",
                minlength: "Name must be at least 3 characters"
            },
            email: {
                required: "Please enter your email",
                email: "Please enter a valid email address"
            },
            phone: {
                required: "Please enter your contact number",
                digits: "Only numbers are allowed",
                minlength: "Contact number is too short",
                maxlength: "Contact number is too long"
            },
            message: {
                required: "Please enter your message",
                minlength: "Message must be at least 5 characters"
            }
        },

        submitHandler: function (form) {
            alert("Form submitted successfully!");
            form.reset();
            $("#formModal").fadeOut();
        }
    });

});
