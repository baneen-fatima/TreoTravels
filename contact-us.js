 $(document).ready(function () {

            $("#contactForm").validate({

                rules: {
                    name: {
                        required: true,
                        minlength: 3
                    },
                    email: {
                        required: true
                    },
                    phone: {
                        required: true,
                        digits: true,
                        minlength: 10,
                        maxlength: 15
                    },
                    message: {
                        required: true,
                        minlength: 60
                    }
                },

                messages: {
                    name: {
                        required: "Please enter your name",
                        minlength: "Name must be at least 3 characters"
                    },
                    email: {
                        email: "Please enter a valid email address"
                    },
                    phone: {
                        required: "Please enter your contact number",
                        digits: "Only numbers are allowed",
                        minlength: "Phone number must be at least 10 digits",
                        maxlength: "Phone number cannot exceed 15 digits"
                    },
                    message: {
                        required: "Please enter your message",
                        minlength: "Message must be at least 10 characters"
                    }
                },

                submitHandler: function (form) {
                    alert("Form submitted successfully!");
                    form.reset();
                }
            });

        });