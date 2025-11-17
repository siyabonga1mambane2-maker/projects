        const robot = document.getElementById('robot');
        const jumpBtn = document.getElementById('jumpBtn');
        const armsBtn = document.getElementById('armsBtn');
        const legsBtn = document.getElementById('legsBtn');
        const walkBtn = document.getElementById('walkBtn');
        const danceBtn = document.getElementById('danceBtn');
        const resetBtn = document.getElementById('resetBtn');
        const happyBtn = document.getElementById('happyBtn');
        const sadBtn = document.getElementById('sadBtn');
        const surprisedBtn = document.getElementById('surprisedBtn');
        const normalBtn = document.getElementById('normalBtn');
        const status = document.getElementById('status');
        const colorOptions = document.querySelectorAll('.color-option');

        const head = document.querySelector('.head');
        const body = document.querySelector('.body');
        const arms = document.querySelectorAll('.arm');
        const legs = document.querySelectorAll('.leg');

        let armsUp = false;
        let legsUp = false;
        let isWalking = false;
        let isDancing = false;

        // Movement controls
        jumpBtn.addEventListener('click', () => {
            resetSpecialActions();
            robot.classList.add('jumping');
            status.textContent = "Robot is jumping!";
            
            setTimeout(() => {
                robot.classList.remove('jumping');
                status.textContent = "Jump completed!";
            }, 800);
        });

        armsBtn.addEventListener('click', () => {
            resetSpecialActions();
            if (armsUp) {
                robot.classList.remove('arms-up');
                armsUp = false;
                status.textContent = "Arms lowered";
            } else {
                robot.classList.add('arms-up');
                armsUp = true;
                status.textContent = "Arms lifted!";
            }
        });

        legsBtn.addEventListener('click', () => {
            resetSpecialActions();
            if (legsUp) {
                robot.classList.remove('legs-up');
                legsUp = false;
                status.textContent = "Legs lowered";
            } else {
                robot.classList.add('legs-up');
                legsUp = true;
                status.textContent = "Legs lifted!";
            }
        });

        walkBtn.addEventListener('click', () => {
            resetSpecialActions();
            if (isWalking) {
                robot.classList.remove('walking');
                isWalking = false;
                status.textContent = "Stopped walking";
            } else {
                robot.classList.add('walking');
                isWalking = true;
                status.textContent = "Robot is walking!";
            }
        });

        danceBtn.addEventListener('click', () => {
            resetSpecialActions();
            if (isDancing) {
                robot.classList.remove('dancing');
                isDancing = false;
                status.textContent = "Stopped dancing";
            } else {
                robot.classList.add('dancing');
                isDancing = true;
                status.textContent = "Robot is dancing!";
            }
        });

        resetBtn.addEventListener('click', () => {
            resetAll();
            status.textContent = "Robot reset to default position";
        });

        // Expression controls
        happyBtn.addEventListener('click', () => {
            resetExpressions();
            robot.classList.add('happy');
            status.textContent = "Robot is happy!";
        });

        sadBtn.addEventListener('click', () => {
            resetExpressions();
            robot.classList.add('sad');
            status.textContent = "Robot is sad!";
        });

        surprisedBtn.addEventListener('click', () => {
            resetExpressions();
            robot.classList.add('surprised');
            status.textContent = "Robot is surprised!";
        });

        normalBtn.addEventListener('click', () => {
            resetExpressions();
            status.textContent = "Robot face reset to normal";
        });

        // Color controls
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                const color = option.getAttribute('data-color');
                changeColor(color);
                status.textContent = `Robot color changed to ${color}!`;
            });
        });

        // Helper functions
        function resetSpecialActions() {
            robot.classList.remove('walking', 'dancing');
            isWalking = false;
            isDancing = false;
        }

        function resetExpressions() {
            robot.classList.remove('happy', 'sad', 'surprised');
        }

        function resetAll() {
            resetSpecialActions();
            resetExpressions();
            robot.classList.remove('jumping', 'arms-up', 'legs-up');
            armsUp = false;
            legsUp = false;
            
            // Reset to default colors
            head.style.backgroundColor = '#3498db';
            body.style.backgroundColor = '#2ecc71';
            arms.forEach(arm => arm.style.backgroundColor = '#e74c3c');
            legs.forEach(leg => leg.style.backgroundColor = '#f39c12');
        }

        function changeColor(color) {
            switch(color) {
                case 'blue':
                    head.style.backgroundColor = '#3498db';
                    body.style.backgroundColor = '#2980b9';
                    arms.forEach(arm => arm.style.backgroundColor = '#1f618d');
                    legs.forEach(leg => leg.style.backgroundColor = '#154360');
                    break;
                case 'red':
                    head.style.backgroundColor = '#e74c3c';
                    body.style.backgroundColor = '#c0392b';
                    arms.forEach(arm => arm.style.backgroundColor = '#922b21');
                    legs.forEach(leg => leg.style.backgroundColor = '#641e16');
                    break;
                case 'green':
                    head.style.backgroundColor = '#2ecc71';
                    body.style.backgroundColor = '#27ae60';
                    arms.forEach(arm => arm.style.backgroundColor = '#1e8449');
                    legs.forEach(leg => leg.style.backgroundColor = '#145a32');
                    break;
                case 'purple':
                    head.style.backgroundColor = '#9b59b6';
                    body.style.backgroundColor = '#8e44ad';
                    arms.forEach(arm => arm.style.backgroundColor = '#6c3483');
                    legs.forEach(leg => leg.style.backgroundColor = '#4a235a');
                    break;
                case 'yellow':
                    head.style.backgroundColor = '#f1c40f';
                    body.style.backgroundColor = '#f39c12';
                    arms.forEach(arm => arm.style.backgroundColor = '#d68910');
                    legs.forEach(leg => leg.style.backgroundColor = '#b9770e');
                    break;
            }
        }