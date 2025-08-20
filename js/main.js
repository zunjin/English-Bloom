$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  // ハンバーガーメニューをクリックした時
  $(".toggle_btn").on("click", function () {
    $("header").toggleClass("open");
  });
  // メニューのリンクをクリックした時
  $("#navi a").on("click", function () {
    $("header").toggleClass("open");
  });

    /*=================================================
  Inview（画面に表示されたタイミングで処理を実行）
  ===================================================*/
  $(window).scroll(function () {
    $(".inview-slide-left").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("slide-left");
      }
    });
  });

  $(window).scroll(function () {
    $(".inview-slide-right").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("slide-right");
      }
    });
  });
  // /*=================================================
  // スクロール時の画像フェード表示
  // ===================================================*/
  // // スクロール時のイベント
  $(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".fadein").each(function () {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 200) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(0)");
      }
    });
  });

  $(window).scroll(function() {
    // 画面の高さとスクロール量を計算
    var windowHeight = $(window).height();
    var scrollPos = $(window).scrollTop();
    
    // 各li要素を順番に処理
    $('.voice-list li').each(function(i) {
        // 要素の位置を取得
        var elemPos = $(this).offset().top;

        // 要素が画面内に入ったらアニメーションを実行
        // (画面の下から200px手前で開始)
        if (scrollPos > elemPos - windowHeight + 200) {
            // delay()とqueue()を使って、順番にクラスを付与
            $(this).delay(i * 300).queue(function() {
                $(this).addClass('is-fadein');
                $(this).dequeue();
            });
        }
    });
  });

});