
$(document).ready(function () {

    $("#GT").click(function () {
        $("#CT").removeClass("active");   // reset couple
        $(this).toggleClass("active");   // activate group

        $('img[data-tour="couple"]').hide();
        $('img[data-tour="group"]').show();
    });

    $("#CT").click(function () {
        $("#GT").removeClass("active");   // reset group
        $(this).toggleClass("active");   // activate couple

        $('img[data-tour="group"]').hide();
        $('img[data-tour="couple"]').show();
    });

});