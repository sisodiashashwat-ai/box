$(function(){
    let score=0;
    function moveBox()
    {
        let x=Math.random()*(window.innerWidth-100);
        let y=Math.random()*(window.innerHeight-150);

        $('#box').css({
            left: x +'px',
            top : y+'px'
        });
    }
    setInterval(moveBox,600);

    $('#box').click(()=>{
        score++;
        $('#score').text(score);
        moveBox();
    });
    moveBox();
})