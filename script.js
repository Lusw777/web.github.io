// 添加简单的交互效果
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.character-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
        
        // 添加点击效果
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 300);
        });
    });
    
    // 页面加载时的动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
    
    // 添加背景音乐控制（可选）
    const audio = document.createElement('audio');
    audio.src = 'background-music.mp3'; // 您可以添加背景音乐
    audio.loop = true;
    audio.volume = 0.3;
    
    // 点击页面任意位置播放/暂停音乐
    document.body.addEventListener('click', function() {
        if (audio.paused) {
            audio.play().catch(e => console.log('自动播放被阻止，需要用户交互'));
        } else {
            audio.pause();
        }
    });
});