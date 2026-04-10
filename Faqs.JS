
        $(document).ready(function () {

            $(".accordion-header").on("click", function () {

                // Toggle the clicked item
                var $header = $(this);
                var $item = $header.parent();
                var $content = $header.next();

                // Check if already open
                if ($item.hasClass("active")) {
                    $item.removeClass("active");
                    $content.slideUp(300);
                } else {
                    // Close others
                    $(".accordion-item").removeClass("active");
                    $(".accordion-content").slideUp(300);

                    // Open current
                    $item.addClass("active");
                    $content.slideDown(300);
                }

            });

        });
    