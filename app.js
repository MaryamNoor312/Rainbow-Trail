  let btn = document.getElementById('btn');

  btn.onclick = function() {
    let colors = ['#cd06ffff', '#780e93ff', '#ca75e0', '#6f307eff', '#9100b5ff', 'purple', '#c01dccff'];
    let random = Math.floor(Math.random() * colors.length);
    let color = colors[random];
    document.body.style.backgroundColor = color;
  }