$(document).ready(function () {
    // Al cargar la página, ocultamos las cortinas
    $('.left-curtain').css('width', '0%');
    $('.right-curtain').css('width', '0%');

    // Función para abrir la carta
    $('.valentines-day').click(function () {
        $('.envelope').css({ 'animation': 'fall 3s linear 1', '-webkit-animation': 'fall 3s linear 1' });
        $('.envelope').fadeOut(800, function () {
            $('.valentines-day .heart, .valentines-day .text, .valentines-day .front').hide();

            $('#card').css({ 'visibility': 'visible', 'opacity': 0, 'transform': 'scale(0.1)' });
            $('#card').animate({ 'opacity': 1 }, {
                duration: 1000, step: function (now, fx) {
                    var scale = 1 + Math.sin(now * Math.PI) * 0.1;
                    $(this).css('transform', 'scale(' + scale + ')');
                }
            });
        });
    });

    // Función para cerrar la carta al tocar el corazón que late
    $(document).on('click', '.side.one .fa-heart', function (e) {
        e.stopPropagation(); // Evita conflictos de clics

        // 1. Ocultamos la carta
        $('#card').css({ 'visibility': 'hidden', 'opacity': 0 });

        // 2. Volvemos a mostrar el sobre y sus elementos
        $('.envelope').fadeIn(500).css('animation', 'none'); 
        $('.valentines-day .heart, .valentines-day .text, .valentines-day .front').show();
        
        console.log("Carta cerrada y sobre restaurado");
    });
});