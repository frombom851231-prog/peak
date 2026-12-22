$(function () {
    $('#peaksign').fullpage({
        anchors: ['home', 'about', 'portfolio', 'process', 'contact', 'footer'],
        menu: '#menu',
        sectionsColor: ['#202020', '#f7f5f1', '#eeeeee', '#ffffff', '#202020', '#111111'],
        navigation: true,
        navigationPosition: 'right',
        navigationTooltips: ['홈', '회사소개', '제작분야', '작업과정', '문의', '푸터'],
        responsiveWidth: 1000,
        afterLoad: function (anchorLink, index) {
            console.log(index);
            if (index > 1) {
                $('header').css({'background': '#ffffff', 'color': '#222222'});
            } else {
                $('header').css({'background': '#202020', 'color': '#ffffff'});
            }
        }
    });
});
