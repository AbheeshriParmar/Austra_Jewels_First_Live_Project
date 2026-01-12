(function ($) {
    'use strict';

    // Tab Script 
    $('.austra-tabs-nav li:first-child').addClass('active');
    $('.austra-single-tab').hide();
    $('.austra-single-tab:first').show();
    $('.austra-tabs-nav li').click(function () {
        $('.austra-tabs-nav li').removeClass('active');
        $(this).addClass('active');
        $('.austra-single-tab').hide();
        var activeTab = $(this).find('a').attr('href');
        $(activeTab).fadeIn();
        return false;
    });

    // Login Pws show hide Toggle 
    $('#togglePassword').on('click', function () {
        const passwordInput = $('#password');
        const type = passwordInput.attr('type');

        // Toggle input type
        if (type === 'password') {
            passwordInput.attr('type', 'text');
            $('.eye-off').hide();
            $('.eye').show();
        } else {
            passwordInput.attr('type', 'password');
            $('.eye').hide();
            $('.eye-off').show();
        }
    });

    /* Menu Toggle */
    $(".menu-btn").on('click', function (event) {
        $(".main-menu, .menu-btn").toggleClass("open-menu");
    });
    $("body").on('click', function () {
        $(".main-menu, .menu-btn").removeClass("open-menu");
    });
    $(".menu-btn, .main-menu").on('click', function (event) {
        event.stopPropagation();
    });

    // Modal Script 

    $(function () {
        $(document).on('click', '[open-modal]', function () {
            $('body').addClass("austraa-modal-open");
            var id = $(this).attr('open-modal');
            $('.austraa-custom-modal#' + id).addClass('active');
        });
        $(document).on('click', '[austraa-close-modal]', function () {
            $('body').removeClass("austraa-modal-open");
            $(this).parents('.austraa-custom-modal').removeClass('active');
        });
        $(document).on('click', '.austraa-custom-modal', function (e) {
            if (e.target !== this) { return };
            $(this).removeClass('active');
            $('body').removeClass("austraa-modal-open");
        });
    });

    // nice select calling 
    $(document).ready(function() {
        $('.isNiceSelect').niceSelect();
    });


})(jQuery);

