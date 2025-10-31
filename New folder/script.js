 let interval = null;
        let count = 0;
        let countdownMode = false;

        const timerDisplay = document.getElementById('timer');
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const resumeBtn = document.getElementById('resumeBtn');

        function updateDisplay() {
            let hours = Math.floor(count / 3600);
            let minutes = Math.floor((count % 3600) / 60);
            let seconds = count % 60;

            let h = hours < 10 ? `0${hours}` : hours;
            let m = minutes < 10 ? `0${minutes}` : minutes;
            let s = seconds < 10 ? `0${seconds}` : seconds;

            timerDisplay.textContent = `${h}:${m}:${s}`;
        }

        function start() {
            if (interval !== null) return;

            // Get input values
            let inputH = parseInt(document.getElementById('hours').value) || 0;
            let inputM = parseInt(document.getElementById('minutes').value) || 0;
            let inputS = parseInt(document.getElementById('seconds').value) || 0;

            if (inputH > 0 || inputM > 0 || inputS > 0) {
                count = (inputH * 3600) + (inputM * 60) + inputS;
                countdownMode = true;
            }

            interval = setInterval(function () {
                if (countdownMode) {
                    if (count > 0) {
                        count--;
                        updateDisplay();
                    } else {
                        clearInterval(interval);
                        interval = null;
                        alert("Time's up!");
                        resetButtons();
                    }
                } else {
                    count++;
                    updateDisplay();
                }
            }, 1000);

            updateDisplay();
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            resumeBtn.disabled = true;
        }

        function pause() {
            clearInterval(interval);
            interval = null;
            pauseBtn.disabled = true;
            resumeBtn.disabled = false;
        }

        function resume() {
            if (interval === null) {
                start();
            }
            pauseBtn.disabled = false;
            resumeBtn.disabled = true;
        }

        function reset() {
            clearInterval(interval);
            interval = null;
            count = 0;
            countdownMode = false;
            updateDisplay();
            document.getElementById('hours').value = '';
            document.getElementById('minutes').value = '';
            document.getElementById('seconds').value = '';
            resetButtons();
        }

        function resetButtons() {
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            resumeBtn.disabled = true;
        }

        updateDisplay();