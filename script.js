document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal on Scroll Logic
    const revealElements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animate circular progress bars
                const circles = entry.target.querySelectorAll('.progress');
                circles.forEach(circle => {
                    const pct = circle.dataset.pct;
                    const radius = circle.r.baseVal.value;
                    const circumference = 2 * Math.PI * radius;
                    const offset = circumference - (pct / 100) * circumference;
                    circle.style.strokeDasharray = `${circumference} ${circumference}`;
                    circle.style.strokeDashoffset = offset;
                });
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));

    // 2. Interactive Diligence Dashboard (Live Monitor)
    const logMonitor = document.getElementById('log-monitor');
    if (logMonitor) {
        const artifacts = [
            "> [INFO] 김형래 후보자의 검증된 데이터 로드 중...",
            "> [INFO] 근태 기록 확인 중... 100% 무결점 일치.",
            "> [INFO] 실무 기술 실습 시간 검증 중...",
            "> [STATUS] 512시간의 유지보수 시뮬레이션 완료 확인.",
            "> [INFO] 기술 저장소 접근: amk-maintenance-ai.git",
            "> [INFO] 지각/결석 0건 기록됨. 성실도 등급: Tier 1.",
            "> [SUCCESS] 247개의 기술 리포트 동기화 완료. 데이터 무결성: 100%",
            "> [INFO] 현장 경험 로그 v2.0 스캔 중...",
            "> [SUCCESS] PLC 정밀 제어 (웨이퍼) 숙련도 확인.",
            "> [SUCCESS] AI 유지보수 에이전트 추론 로직 검증 완료.",
            "> [STATUS] 모든 시스템 정상. 타겟: Applied Materials Korea 투입 준비 완료."
        ];

        let index = 0;
        const addLog = () => {
            if (index < artifacts.length) {
                const p = document.createElement('p');
                p.style.marginTop = "0.5rem";
                p.style.color = index > 5 ? "#00A3AD" : "#444";
                p.innerText = artifacts[index];
                logMonitor.appendChild(p);
                logMonitor.scrollTop = logMonitor.scrollHeight;
                index++;
                setTimeout(addLog, 1200);
            }
        };
        
        // Start after reveal
        const dashObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                addLog();
                dashObserver.disconnect();
            }
        });
        dashObserver.observe(logMonitor);
    }

    // 3. Smooth Anchor Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Parallax effect for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Hover sound/haptic feedback simulation (Visual-only)
    const cards = document.querySelectorAll('.dna-card, .exp-card, .stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'rgba(0, 163, 173, 0.8)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'var(--amk-border)';
        });
    });

    // Chatbot Logic
    const chatTrigger = document.getElementById('chat-trigger');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatContent = document.getElementById('chat-content');
    const quickReplies = document.querySelectorAll('.quick-reply');

    chatTrigger.addEventListener('click', () => {
        chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
    });

    closeChat.addEventListener('click', () => {
        chatWindow.style.display = 'none';
    });

    const responses = {
        'hy': '김형래 후보자는 "신뢰"와 "정밀"을 두 축으로 합니다. 제2신속대응사단에서 증명된 무결점 근태와 로봇 소프트웨어 전공 지식을 결합하여, AMK의 고도화된 장비를 완벽히 케어할 준비가 된 인재입니다.',
        'tech': 'AMK의 복잡한 식각, 증착 장비 유지보수에 필수적인 PLC 제어, 공압 시스템, 3D CAD 역량을 갖추고 있으며, 특히 AI 에이전트를 활용한 데이터 기반 트러블슈팅에 독보적인 강점이 있습니다.',
        'ver': '하단의 Verified Living Proof 섹션을 보십시오. 247건의 누적 기록은 단순한 숫자가 아닌, 김형래 후보자가 매일 한 약속을 지켜온 "증거"입니다. 100%의 일관성을 확인하실 수 있습니다.'
    };

    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => {
            const msgKey = btn.dataset.msg;
            const userMsg = document.createElement('div');
            userMsg.className = 'message user-msg';
            userMsg.innerText = btn.innerText;
            chatContent.appendChild(userMsg);

            // Typing simulation
            const typing = document.createElement('div');
            typing.className = 'message agent-msg';
            typing.innerText = '답변 생성 중...';
            chatContent.appendChild(typing);
            chatContent.scrollTop = chatContent.scrollHeight;

            setTimeout(() => {
                typing.innerText = responses[msgKey];
                chatContent.scrollTop = chatContent.scrollHeight;
            }, 1000);
        });
    });

    // 5. Free Board Logic
    const boardForm = document.getElementById('board-form');
    const postsList = document.getElementById('posts-list');
    const boardFormContainer = document.getElementById('board-form-container');
    const btnShowWrite = document.getElementById('btn-show-write');
    const btnCloseWrite = document.getElementById('btn-close-write');
    const editIndexField = document.getElementById('edit-index');
    const submitBtn = document.getElementById('submit-btn');
    const cancelEditBtn = document.getElementById('cancel-edit');
    
    // Load posts from localStorage
    let posts = JSON.parse(localStorage.getItem('amk_board_posts') || '[]');
    
    const savePosts = () => {
        localStorage.setItem('amk_board_posts', JSON.stringify(posts));
    };

    const toggleWriteForm = (show) => {
        boardFormContainer.style.display = show ? 'block' : 'none';
        if (!show) {
            boardForm.reset();
            editIndexField.value = '-1';
            submitBtn.innerHTML = '등록하기 <i class="fas fa-paper-plane"></i>';
            cancelEditBtn.style.display = 'none';
        }
    };

    btnShowWrite.addEventListener('click', () => toggleWriteForm(true));
    btnCloseWrite.addEventListener('click', () => toggleWriteForm(false));
    cancelEditBtn.addEventListener('click', () => toggleWriteForm(false));
    
    const renderPosts = () => {
        if (posts.length === 0) {
            postsList.innerHTML = '<div class="no-posts">아직 등록된 게시물이 없습니다. 첫 번째 질문을 남겨보세요!</div>';
            return;
        }
        
        postsList.innerHTML = '';
        posts.forEach((post, index) => {
            const postDate = new Date(post.date).toLocaleString('ko-KR');
            const postEl = document.createElement('div');
            postEl.className = 'post-card';
            postEl.innerHTML = `
                <div class="post-header">
                    <div class="post-meta">
                        <span class="post-author">${post.name} (${post.email}) | ${post.phone || 'N/A'}</span>
                        <span class="post-date">${postDate}</span>
                    </div>
                    <div class="post-menu">
                        <button class="btn-edit-post"><i class="fas fa-edit"></i> 수정</button>
                        <button class="btn-delete-post"><i class="fas fa-trash"></i> 삭제</button>
                    </div>
                </div>
                <div class="post-content">${post.message}</div>
                <div class="replies-section">
                    ${(post.replies || []).map(reply => `
                        <div class="reply-card">
                            <span class="reply-author">김형래 (후보자 리플라이)</span>
                            <div class="reply-text">${reply}</div>
                        </div>
                    `).join('')}
                    <div class="reply-input-group">
                        <input type="text" placeholder="매니저/인사담당자용 리플라이 입력..." class="reply-input">
                        <button class="btn btn-primary btn-small btn-reply-post">답변</button>
                    </div>
                </div>
            `;

            // Attach listeners to buttons within this post element
            const editBtn = postEl.querySelector('.btn-edit-post');
            const deleteBtn = postEl.querySelector('.btn-delete-post');
            const replyBtn = postEl.querySelector('.btn-reply-post');
            const replyInput = postEl.querySelector('.reply-input');

            deleteBtn.addEventListener('click', () => {
                if (confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
                    posts.splice(index, 1);
                    savePosts();
                    renderPosts();
                }
            });

            editBtn.addEventListener('click', () => {
                document.getElementById('board-name').value = post.name;
                document.getElementById('board-email').value = post.email;
                document.getElementById('board-phone').value = post.phone || '';
                document.getElementById('board-message').value = post.message;
                editIndexField.value = index;
                submitBtn.innerHTML = '수정 완료 <i class="fas fa-check"></i>';
                cancelEditBtn.style.display = 'block';
                toggleWriteForm(true);
                boardFormContainer.scrollIntoView({ behavior: 'smooth' });
            });

            replyBtn.addEventListener('click', () => {
                const replyText = replyInput.value.trim();
                if (replyText) {
                    if (!posts[index].replies) posts[index].replies = [];
                    posts[index].replies.push(replyText);
                    savePosts();
                    renderPosts();
                }
            });

            postsList.appendChild(postEl);
        });
    };
    
    boardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('board-name').value;
        const email = document.getElementById('board-email').value;
        const phone = document.getElementById('board-phone').value;
        const message = document.getElementById('board-message').value;
        const editIdx = parseInt(editIndexField.value);
        
        if (editIdx > -1) {
            // Update existing
            posts[editIdx] = {
                ...posts[editIdx],
                name,
                email,
                phone,
                message,
                updatedAt: new Date().toISOString(),
                replies: posts[editIdx].replies || []
            };
        } else {
            // Create new
            const newPost = {
                name,
                email,
                phone,
                message,
                date: new Date().toISOString(),
                replies: []
            };
            posts.unshift(newPost);
        }
        
        savePosts();
        renderPosts();
        toggleWriteForm(false);
    });
    
    // 6. Resume Modal Logic
    const resumeModal = document.getElementById('resume-modal');
    const btnResume = document.getElementById('btn-resume');
    const closeResume = document.getElementById('close-resume');

    if (btnResume && resumeModal) {
        btnResume.addEventListener('click', () => {
            resumeModal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Block scroll
        });

        closeResume.addEventListener('click', () => {
            resumeModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scroll
        });

        // Close on outside click
        window.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                resumeModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    renderPosts();
});
