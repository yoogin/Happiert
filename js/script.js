// a클릭시 위로 올라가는것 없앰
$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
})

//scrolla.js
$(function(){
    $('.animate').scrolla({
        mobile:true,
        once: false
    });
});

// header
// $(window).on('scroll',function(){
//     let scrollPos = $(document).scrollTop();
//     hidden();

//     function hidden(){
//         if(scrollPos >200){$('body').addClass('on')}
//         else{$('body').removeClass('on')}
//     }
// });
// hover
// $(function(){
//     $('header .innerHeader .gnb li a').on('mouseenter focus', function(){
//         let gnbIndex = $('header .innerHeader .gnb li a').index($(this));
//         // alert(gnbIndex);
//         // console.log(gnbIndex);
//         $('header .innerHeader .gnb').removeClass('on');
//         $('header .innerHeader .gnb:eq('+ gnbIndex +')').addClass('on');
//     });
//     $('header').on('mouseenter blur', function(){
//         $('.gnb').removeClass('on');
//     });
// });

let lastScroll = 0;

$(window).on('scroll', function () {
    let scrollPos = $(document).scrollTop(); // 현재 스크롤 위치

    if (scrollPos > lastScroll && scrollPos > 100) {
        // 아래로 스크롤 → 숨기기
        $('header').addClass('hide');
    } else {
        // 위로 스크롤 → 보이기
        $('header').removeClass('hide');
    }

    lastScroll = scrollPos;
});


// top버튼
$(function() {
    $('.topBtn').on('click', function(e){
        e.preventDefault();
        $('html, body').stop().animate({ scrollTop: 0 }, 800);
    });
});

// $(function(){
//     $('.cont .object').slick({
//         arrows: true,
//         dots: true,//인디케이트는 처음에 false로 작성 arrows를 css적용한 후 true로 
//         fade: true,
//         autoplay: true,
//         autoplaySpeed: 4000,
//         pauseOnHover: false,
//         pauseOnFocus: false
//     });
//     $('.slick-prev').text("prev")
// });
let swiperInstance = null;

function initSwiper() {
    if (window.innerWidth < 1024 && !swiperInstance) {
        swiperInstance = new Swiper(".swiper-container", {
            slidesPerView: "auto",
            spaceBetween: 16,
            freeMode: true, // 마우스로 자유롭게 스크롤
            loop: false,
        });
    } else if (window.innerWidth >= 1024 && swiperInstance) {
        swiperInstance.destroy(true, true);
        swiperInstance = null;
    }
}

window.addEventListener("load", initSwiper);
window.addEventListener("resize", initSwiper);