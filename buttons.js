<!DOCTYPE html>
<html>
<head>
  <title>Increase & Decrease</title>
</head>
<body>
  <h2 id="count">0</h2>

  <button onclick="increase()">1 (Increase)</button>
  <button onclick="decrease()">0 (Decrease)</button>

  <script>
    let value = 0;

    function increase() {
      value++;
      document.getElementById("count").innerText = value;
    }

    function decrease() {
      value--;
      document.getElementById("count").innerText = value;
    }
  </script>
</body>
</html>
