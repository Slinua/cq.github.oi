// 导航栏滚动效果
const header = document.querySelector('.header');
const scrollToTopButton = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // 显示/隐藏回到顶部按钮
    if (window.scrollY > 300) {
        scrollToTopButton.classList.add('visible');
    } else {
        scrollToTopButton.classList.remove('visible');
    }
});

// 移动端菜单
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 关闭移动端菜单（点击链接后）
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 回到顶部按钮功能
scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 添加页面淡入效果
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        observer.observe(section);
    });
	 // 评论功能
	    const commentForm = document.getElementById('comment-form');
	    const commentsList = document.getElementById('comments-list');
	    
	    // 加载评论
	    function loadComments() {
	        const comments = JSON.parse(localStorage.getItem('attraction-comments')) || [];
	        commentsList.innerHTML = '';
	        
	        comments.forEach((comment, index) => {
	            const commentElement = document.createElement('div');
	            commentElement.className = 'comment-card';
	            commentElement.innerHTML = `
	                <button class="delete-comment" data-index="${index}">×</button>
	                <div class="comment-header">
	                    <span class="comment-author">${comment.name}</span>
	                    <span class="comment-date">${new Date(comment.date).toLocaleString()}</span>
	                </div>
	                <div class="comment-content">${comment.text}</div>
	            `;
	            commentsList.appendChild(commentElement);
	        });
	        
	        // 添加删除评论事件
	        document.querySelectorAll('.delete-comment').forEach(button => {
	            button.addEventListener('click', function() {
	                const index = parseInt(this.getAttribute('data-index'));
	                deleteComment(index);
	            });
	        });
	    }
	    
	    // 添加评论
	    commentForm.addEventListener('submit', function(e) {
	        e.preventDefault();
	        
	        const name = document.getElementById('comment-name').value.trim();
	        const text = document.getElementById('comment-text').value.trim();
	        
	        if (!name || !text) {
	            alert('请填写昵称和评论内容');
	            return;
	        }
	        
	        const comments = JSON.parse(localStorage.getItem('attraction-comments')) || [];
	        const newComment = {
	            name,
	            text,
	            date: new Date().toISOString()
	        };
	        
	        comments.unshift(newComment);
	        localStorage.setItem('attraction-comments', JSON.stringify(comments));
	        
	        loadComments();
	        commentForm.reset();
	    });
	    
	    // 删除评论
	    function deleteComment(index) {
	        if (confirm('确定要删除这条评论吗？')) {
	            const comments = JSON.parse(localStorage.getItem('attraction-comments')) || [];
	            comments.splice(index, 1);
	            localStorage.setItem('attraction-comments', JSON.stringify(comments));
	            loadComments();
	        }
	    }
	    
	    // 初始加载评论
	    loadComments();
});