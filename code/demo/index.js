$(document).ready(function () {
    var name = ['张三', '李四', '王五']
    var fen = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    var set1; // 声明set1变量，使其拥有更广的作用域

    var funName = () => {
        // 清除之前的定时器，防止多个定时器同时运行
        if (set1) {
            clearInterval(set1);
        }
        set1 = setInterval(() => {
            var nameIndex = Math.floor(Math.random() * 3)
            var fenIndex = Math.floor(Math.random() * 10)

            $('#name').text(name[nameIndex])
            $('#fenShu').text(fen[fenIndex])
        }, 0.2 * 1000)
    }

    var funClear = () => {
        clearInterval(set1)
        set1 = null; // 清除定时器后将set1设为null
    }

    // 定义按钮的事件
    $('#btn1').click(() => funName())
    $('#btn2').click(() => funClear())
})