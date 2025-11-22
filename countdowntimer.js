<!DOCTYPE html>
<html>
<head>
  <title>Countdown Timer</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      margin-top: 50px;
    }
    #timer {
      font-size: 36px;
      font-weight: bold;
      margin: 20px;
    }
    button {
      margin: 5px;
      padding: 10px 20px;
      font-size: 18px;
      cursor: pointer;
    }
  </style>
</head>
<body>

  <h2>Countdown Timer</h2>
  <div>
    <button onclick="startTimer(10)">10 Minutes</button>
    <button onclick="startTimer(20)">20 Minutes</button>
    <button onclick="startTimer(30)">30 Minutes</button>
  </div>
  <div id="timer">00:00</div>

  <script>
    let timerInterval;

    function startTimer(minutes) {
      clearInterval(timerInterval);
      let seconds = minutes * 60;

      timerInterval = setInterval(() => {
        let min = Math.floor(seconds / 60);
        let sec = seconds % 60;
        document.getElementById("timer").innerText =
          String(min).padStart(2, '0') + ":" + String(sec).padStart(2, '0');
        seconds--;

        if (seconds < 0) {
          clearInterval(timerInterval);
          document.getElementById("timer").innerText = "Time Up!";
        }
      }, 1000);
    }
  </script>

</body>
</html>