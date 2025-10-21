// Professional JavaScript for portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', function() {
            navbar.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.navbar a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbar.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // Active navigation highlighting
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navbar a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Typing effect function
    function typeEffect() {
        const typedText = document.querySelector('.typed-text');
        if (!typedText) return;
        
        const texts = [
            { text: 'Web Developer', color: '#00f3ff' },
            { text: 'UI/UX Designer', color: '#ff00c8' },
            { text: 'Student', color: '#4ecdc4' }
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;
        
        function type() {
            if (isPaused) return;
            
            const current = texts[textIndex];
            
            if (isDeleting) {
                typedText.textContent = current.text.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedText.textContent = current.text.substring(0, charIndex + 1);
                charIndex++;
            }

            // Apply color to the current text
            typedText.style.color = current.color;

            // Existing typing logic
            if (!isDeleting && charIndex === current.text.length) {
                isDeleting = true;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    type();
                }, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 100 : 150);
            }
        }
        
        // Start typing
        setTimeout(type, 1000);
    }

    // Scroll animations
    function animateOnScroll() {
        const elements = document.querySelectorAll('.timeline-item, .project-card, .work-item, .lab-item, .resume-section');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Animate skill bars when in view
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-level');
        const skillsSection = document.querySelector('.skills-section');
        
        if (!skillsSection) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-level') + '%';
                bar.style.width = width;
            });
        }
    }

    // Contact form validation
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = contactForm.querySelector('input[type="text"]').value;
                const email = contactForm.querySelector('input[type="email"]').value;
                const subject = contactForm.querySelector('input[placeholder="Subject"]').value;
                const message = contactForm.querySelector('textarea').value;
                
                // Simple validation
                if (name && email && subject && message) {
                    // Show success message
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });
        }
    }

    // Initialize animations
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.timeline-item, .project-card, .work-item, .lab-item, .resume-section');
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        // Set skill bars to 0 initially
        const skillBars = document.querySelectorAll('.skill-level');
        skillBars.forEach(bar => {
            bar.style.width = '0';
            bar.style.transition = 'width 1s ease-in-out';
        });
    }

    // Initialize Block Blast Game
    function initBlockBlastGame() {
        const BOARD_SIZE = 9;
        const BLOCK_SHAPES = [
            { shape: [[1,1,1]], color: "#E57373" }, // Red
            { shape: [[1],[1],[1]], color: "#64B5F6" }, // Blue
            { shape: [[1,1],[1,1]], color: "#BA68C8" }, // Purple
            { shape: [[1,0],[1,1]], color: "#FFD54F" }, // Yellow
            { shape: [[1,1,0],[0,1,1]], color: "#FFB74D" }, // Orange
            { shape: [[1,1,1,1]], color: "#81C784" }, // Green
            { shape: [[1],[1],[1],[1]], color: "#4DD0E1" }, // Cyan
            { shape: [[1,1,1],[0,1,0]], color: "#F06292" }, // T
            { shape: [[0,1,0],[1,1,1]], color: "#FFD6FF" }, // T2
        ];

        const placeSound = document.getElementById('place-sound');
        const clearSound = document.getElementById('clear-sound');
        const gameoverSound = document.getElementById('gameover-sound');
        const boardDiv = document.getElementById('board');
        const blocksDiv = document.getElementById('blocks');
        const gameoverOverlay = document.getElementById('gameover-overlay');
        const restartBtn = document.getElementById('restart-btn');
        const modalRestartBtn = document.getElementById('modal-restart-btn');
        const soundBtn = document.getElementById('sound-btn');
        const finalScore = document.getElementById('final-score');
        const highscoreLabel = document.getElementById('highscore-label');
        const scoreLabel = document.getElementById('score');
        const levelLabel = document.getElementById('level');

        let board = [];
        let blocks = [];
        let score = 0;
        let level = 1;
        let highScore = 0;
        let draggingBlock = null;
        let draggingBlockIdx = null;
        let soundEnabled = JSON.parse(localStorage.getItem('blockblast_sound_enabled') ?? 'true');

        // --- High Score ---
        function loadScores() {
            highScore = Number(localStorage.getItem('blockblast_highscore') || 0);
        }
        
        function saveScore(score) {
            if (score > highScore) {
                highScore = score;
                localStorage.setItem('blockblast_highscore', score);
            }
        }

        function updateLevelDisplay() {
            levelLabel.textContent = `Lv. ${level}`;
        }
        
        function updateScoreDisplay() {
            scoreLabel.textContent = score;
        }

        // --- Sound Option ---
        function updateSoundIcon() {
            if (!soundEnabled) {
                soundBtn.textContent = 'Sound: Off';
            } else {
                soundBtn.textContent = 'Sound: On';
            }
        }
        
        function playSound(audioElement) {
            if (soundEnabled && audioElement) {
                audioElement.currentTime = 0;
                audioElement.play().catch(e => console.log('Audio play failed:', e));
            }
        }
        
        if (soundBtn) {
            soundBtn.onclick = function() {
                soundEnabled = !soundEnabled;
                localStorage.setItem('blockblast_sound_enabled', soundEnabled);
                updateSoundIcon();
            };
        }
        
        updateSoundIcon();

        // --- Board and Block Logic ---
        function randomBlock() {
            const { shape, color } = BLOCK_SHAPES[Math.floor(Math.random() * BLOCK_SHAPES.length)];
            return { shape, color };
        }
        
        function startBoard() {
            board = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
            // More initial blocks as level increases
            let baseFill = 10 + (level-1)*2;
            let randomFillCount = Math.floor(Math.random() * 4) + baseFill;
            let filled = 0, tries = 0;
            while (filled < randomFillCount && tries++ < randomFillCount*6) {
                let r = Math.floor(Math.random() * BOARD_SIZE);
                let c = Math.floor(Math.random() * BOARD_SIZE);
                if (!board[r][c]) {
                    let color = BLOCK_SHAPES[Math.floor(Math.random() * BLOCK_SHAPES.length)].color;
                    board[r][c] = { color };
                    filled++;
                }
            }
        }
        
        function renderBoard() {
            if (!boardDiv) return;
            
            boardDiv.innerHTML = '';
            for (let r = 0; r < BOARD_SIZE; r++) {
                for (let c = 0; c < BOARD_SIZE; c++) {
                    const cellDiv = document.createElement('div');
                    cellDiv.className = 'board-cell';
                    if (board[r][c]) {
                        cellDiv.classList.add('filled');
                        cellDiv.style.setProperty('--block-color', board[r][c].color);
                    }
                    cellDiv.dataset.row = r;
                    cellDiv.dataset.col = c;
                    cellDiv.ondragover = (e) => allowDrop(e, r, c);
                    cellDiv.ondrop = (e) => handleDrop(e, r, c);
                    cellDiv.ondragenter = (e) => highlightCell(e, r, c, true);
                    cellDiv.ondragleave = (e) => highlightCell(e, r, c, false);
                    boardDiv.appendChild(cellDiv);
                }
            }
        }
        
        function renderBlocks() {
            if (!blocksDiv) return;
            
            blocksDiv.innerHTML = '';
            blocks.forEach((block, idx) => {
                const preview = document.createElement('div');
                preview.className = 'block-preview';
                preview.draggable = true;
                preview.id = 'block-' + idx;
                preview.dataset.idx = idx;
                preview.ondragstart = (e) => dragBlock(e, idx);
                preview.ondragend = endDrag;
                preview.ontouchstart = (e) => dragBlockTouchStart(e, idx);
                preview.ontouchmove = (e) => dragBlockTouchMove(e, idx);
                preview.ontouchend = (e) => dragBlockTouchEnd(e, idx);

                const grid = document.createElement('div');
                grid.className = 'block-grid';
                grid.style.gridTemplateRows = `repeat(${block.shape.length}, 1fr)`;
                grid.style.gridTemplateColumns = `repeat(${block.shape[0].length}, 1fr)`;
                
                for (let r = 0; r < block.shape.length; r++) {
                    for (let c = 0; c < block.shape[0].length; c++) {
                        if (block.shape[r][c]) {
                            const bcell = document.createElement('div');
                            bcell.className = 'block-cell';
                            bcell.style.setProperty('--block-color', block.color);
                            grid.appendChild(bcell);
                        } else {
                            // Add empty cell for proper grid alignment
                            const emptyCell = document.createElement('div');
                            emptyCell.className = 'block-cell empty';
                            grid.appendChild(emptyCell);
                        }
                    }
                }
                preview.appendChild(grid);
                blocksDiv.appendChild(preview);
            });
        }

        // --- Drag and Drop Logic ---
        function dragBlock(e, idx) {
            draggingBlock = blocks[idx];
            draggingBlockIdx = idx;
            e.dataTransfer.setData("blockIdx", idx);
            setTimeout(() => {
                const blockEl = document.getElementById('block-' + idx);
                if (blockEl) blockEl.classList.add('dragging');
            }, 0);
        }
        
        function endDrag(e) {
            document.querySelectorAll('.block-preview').forEach(el => el.classList.remove('dragging'));
            clearBoardDragHighlights();
            draggingBlock = null;
            draggingBlockIdx = null;
        }
        
        // Mobile touch drag logic:
        function dragBlockTouchStart(e, idx) {
            draggingBlock = blocks[idx];
            draggingBlockIdx = idx;
            const preview = document.getElementById('block-' + idx);
            if (preview) preview.classList.add('dragging');
        }
        
        function dragBlockTouchMove(e, idx) {
            e.preventDefault();
            const touch = e.touches[0];
            const boardRect = boardDiv.getBoundingClientRect();
            const gridX = Math.floor((touch.clientX - boardRect.left) / (boardRect.width / BOARD_SIZE));
            const gridY = Math.floor((touch.clientY - boardRect.top) / (boardRect.height / BOARD_SIZE));
            highlightBoardDrag(gridY, gridX, draggingBlock);
        }
        
        function dragBlockTouchEnd(e, idx) {
            const touch = e.changedTouches[0];
            const boardRect = boardDiv.getBoundingClientRect();
            const gridX = Math.floor((touch.clientX - boardRect.left) / (boardRect.width / BOARD_SIZE));
            const gridY = Math.floor((touch.clientY - boardRect.top) / (boardRect.height / BOARD_SIZE));
            if (canPlaceBlock(draggingBlock, gridY, gridX)) {
                tryPlaceBlock(draggingBlockIdx, gridY, gridX);
            }
            endDrag();
        }

        function allowDrop(e, row, col) {
            e.preventDefault();
        }
        
        function highlightCell(e, row, col, active) {
            if (!draggingBlock) return;
            clearBoardDragHighlights();
            highlightBoardDrag(row, col, draggingBlock, active);
        }
        
        function highlightBoardDrag(row, col, block, active=true) {
            for (let r = 0; r < block.shape.length; r++) {
                for (let c = 0; c < block.shape[0].length; c++) {
                    if (block.shape[r][c]) {
                        let boardR = row + r;
                        let boardC = col + c;
                        if (boardR < BOARD_SIZE && boardC < BOARD_SIZE) {
                            const idx = boardR * BOARD_SIZE + boardC;
                            const cell = boardDiv.children[idx];
                            if (cell) {
                                if (active) {
                                    if (!canPlaceBlock(block, row, col)) {
                                        cell.classList.add('drag-over-invalid');
                                    } else {
                                        cell.classList.add('drag-over-valid');
                                    }
                                } else {
                                    cell.classList.remove('drag-over-valid', 'drag-over-invalid');
                                }
                            }
                        }
                    }
                }
            }
        }
        
        function clearBoardDragHighlights() {
            document.querySelectorAll('.board-cell').forEach(cell => {
                cell.classList.remove('drag-over-valid', 'drag-over-invalid');
            });
        }
        
        function handleDrop(e, row, col) {
            e.preventDefault();
            const blockIdx = Number(e.dataTransfer.getData("blockIdx"));
            tryPlaceBlock(blockIdx, row, col);
            endDrag();
        }
        
        function canPlaceBlock(block, row, col) {
            for (let r = 0; r < block.shape.length; r++) {
                for (let c = 0; c < block.shape[0].length; c++) {
                    if (
                        block.shape[r][c] &&
                        (row + r >= BOARD_SIZE ||
                         col + c >= BOARD_SIZE ||
                         board[row + r][col + c])
                    ) {
                        return false;
                    }
                }
            }
            return true;
        }
        
        function tryPlaceBlock(blockIdx, row, col) {
            const block = blocks[blockIdx];
            if (!canPlaceBlock(block, row, col)) return;
            
            // Place block
            for (let r = 0; r < block.shape.length; r++) {
                for (let c = 0; c < block.shape[0].length; c++) {
                    if (block.shape[r][c]) board[row + r][col + c] = { color: block.color };
                }
            }
            
            playSound(placeSound);
            renderBoard();
            
            setTimeout(() => { // Animate clear
                let cleared = clearRowsCols();
                if (cleared) playSound(clearSound);
                score += cleared * 10;
                
                // Level up every 100 points
                let nextLevel = 1 + Math.floor(score / 100);
                if (nextLevel > level) {
                    level = nextLevel;
                    updateLevelDisplay();
                }
                
                updateScoreDisplay();
                blocks[blockIdx] = randomBlock();
                renderBoard();
                renderBlocks();
                checkGameOver();
            }, clearedRowsColsAnim());
        }
        
        function clearedRowsColsAnim() {
            // Mark to animate clearing rows or cols if any
            let rows = [];
            let cols = [];
            for (let r = 0; r < BOARD_SIZE; r++) {
                if (board[r].every(cell => !!cell)) rows.push(r);
            }
            for (let c = 0; c < BOARD_SIZE; c++) {
                if (board.map(row => row[c]).every(cell => !!cell)) cols.push(c);
            }
            
            if (rows.length || cols.length) {
                for (let r of rows) {
                    for (let c = 0; c < BOARD_SIZE; c++) {
                        const idx = r * BOARD_SIZE + c;
                        if (boardDiv.children[idx]) {
                            boardDiv.children[idx].classList.add('clear-anim');
                        }
                    }
                }
                for (let c of cols) {
                    for (let r = 0; r < BOARD_SIZE; r++) {
                        const idx = r * BOARD_SIZE + c;
                        if (boardDiv.children[idx]) {
                            boardDiv.children[idx].classList.add('clear-anim');
                        }
                    }
                }
                return 410; // ms
            }
            return 0;
        }
        
        function clearRowsCols() {
            let cleared = 0;
            // Rows
            for (let r = 0; r < BOARD_SIZE; r++) {
                if (board[r].every(cell => !!cell)) {
                    cleared++;
                    board[r] = Array(BOARD_SIZE).fill(null);
                }
            }
            // Cols
            for (let c = 0; c < BOARD_SIZE; c++) {
                if (board.map(row => row[c]).every(cell => !!cell)) {
                    for (let r = 0; r < BOARD_SIZE; r++) board[r][c] = null;
                    cleared++;
                }
            }
            return cleared;
        }
        
        function checkGameOver() {
            let possible = false;
            for (let block of blocks) {
                for (let r = 0; r <= BOARD_SIZE - block.shape.length; r++) {
                    for (let c = 0; c <= BOARD_SIZE - block.shape[0].length; c++) {
                        if (canPlaceBlock(block, r, c)) possible = true;
                    }
                }
            }
            
            if (!possible) {
                playSound(gameoverSound);
                setTimeout(() => {
                    showGameOver();
                }, 600);
            }
        }
        
        function showGameOver() {
            saveScore(score);
            loadScores();
            if (gameoverOverlay) gameoverOverlay.classList.remove('hidden');
            if (finalScore) finalScore.textContent = "Score: " + score;
            if (highscoreLabel) {
                highscoreLabel.textContent = (score >= highScore ? "New High Score!" : "High Score: " + highScore);
            }
        }
        
        function hideGameOver() {
            if (gameoverOverlay) gameoverOverlay.classList.add('hidden');
        }
        
        function resetGame() {
            level = 1;
            updateLevelDisplay();
            score = 0;
            updateScoreDisplay();
            startBoard();
            blocks = [randomBlock(), randomBlock(), randomBlock()];
            renderBoard();
            renderBlocks();
            hideGameOver();
        }

        // --- Setup ---
        if (boardDiv && blocksDiv) {
            loadScores();
            resetGame();
            
            if (restartBtn) restartBtn.onclick = resetGame;
            if (modalRestartBtn) modalRestartBtn.onclick = resetGame;
        }
    }

    // Initialize everything
    function init() {
        initAnimations();
        typeEffect();
        initContactForm();
        initBlockBlastGame();
        
        // Event listeners
        window.addEventListener('scroll', function() {
            updateActiveNav();
            animateOnScroll();
            animateSkillBars();
        });
        
        // Initial check
        updateActiveNav();
        animateOnScroll();
        animateSkillBars();
    }

    // Start the application
    init();
});