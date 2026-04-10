$(document).ready(function () {
    $('.testimonial-container').slick({
        arrows: true,
        dots: false,
        autoplay: true,
        autoplaySpeed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1
    });
$('.Umrah-slider').slick({
     arrows: true,
        dots: false,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 500,
});
});
  $(document).ready(function () {
            $('.meet-home').slick({
                autoplay: true,
                autoplaySpeed: 500,
                arrows: true,
                infinite: true,
                slidesToShow: 4,
                slidesToScroll: 1,
                pauseOnHover: true,
                responsive: [
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 3
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 2
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 1
                        }
                    }
                ]
            });
        });

 lightGallery(document.getElementById("gallery"), {
        plugins: [lgZoom, lgThumbnail],
        speed: 500,
        licenseKey: "0000-0000-000-0000",
      });