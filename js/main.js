$(function () {
    $('#minah').fullpage({
        anchors: ['menu1', 'menu2', 'menu3', 'menu4', 'menu5'],
        sectionsColor: ['#aaa', '#bbb', '#ccc', '#ddd', '#eee', '#555'],
        navigation: true,
        navigationPosition: 'right',
        navigationTooltips: ['영역1', '영역2', '영역3', '영역4', '영역5', '푸터'],
        //키보드로 스크롤 안되게 할때
        //keyboardScrolling :false,
        responsiveWidth: 1000,
        afterLoad: function (anchorLink, index) {
            console.log(index)
            if (index > 1) {
                $('header').css('background', 'yellow')
            } else {
                $('header').css('background', 'lightpink')
            }
            if (index == 6){
                alert('마지막영역이야')
            }
        }
    })
})