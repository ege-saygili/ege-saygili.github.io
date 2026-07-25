(function () {
  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function accentRGB() {
    return isDark() ? '91,157,255' : '29,95,191';
  }

  var canvas = document.getElementById('contour-canvas');
  if (canvas) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var draw = function () {
      var hero = canvas.parentElement;
      var w = hero.clientWidth, h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var color = accentRGB();
      var lines = 11;
      for (var i = 0; i < lines; i++) {
        var baseY = h * (0.08 + i * 0.9 / lines);
        var amp = 26 + (i % 4) * 10;
        var freq1 = 0.006 + (i % 3) * 0.0015;
        var freq2 = 0.013 + (i % 5) * 0.001;
        var phase = i * 1.7;
        ctx.beginPath();
        for (var x = 0; x <= w; x += 6) {
          var y = baseY
            + Math.sin(x * freq1 + phase) * amp
            + Math.sin(x * freq2 + phase * 1.3) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(' + color + ',' + (0.10 + (i % 3) * 0.03) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    draw();
    window.addEventListener('resize', draw);
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function drawMotif(canvas) {
    var c = canvas.getContext('2d');
    var w = canvas.width, h = canvas.height;
    var color = accentRGB();
    c.clearRect(0, 0, w, h);
    c.strokeStyle = 'rgba(' + color + ',0.55)';
    c.lineWidth = 1.4;
    var kind = canvas.getAttribute('data-motif');
    c.beginPath();
    if (kind === 'wave') {
      for (var x = 0; x <= w; x += 4) {
        var y = h / 2 + Math.sin(x * 0.09) * (h * 0.28);
        x === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
      }
      c.stroke();
    } else if (kind === 'trace') {
      var y0 = h * 0.5;
      c.moveTo(0, y0);
      c.lineTo(w * 0.25, y0);
      c.lineTo(w * 0.35, y0 - h * 0.3);
      c.lineTo(w * 0.62, y0 - h * 0.3);
      c.lineTo(w * 0.72, y0);
      c.lineTo(w, y0);
      c.stroke();
    } else if (kind === 'scan') {
      var rows = 6;
      for (var r = 0; r < rows; r++) {
        var yy = (r + 0.5) * (h / rows);
        c.moveTo(0, yy);
        c.lineTo(w, yy);
      }
      c.globalAlpha = 0.55;
      c.stroke();
      c.beginPath();
      c.globalAlpha = 1;
      c.rect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
      c.stroke();
    } else if (kind === 'foam') {
      var cols = 7, rows2 = 3;
      for (var cx = 0; cx <= cols; cx++) {
        var xx = cx * (w / cols);
        c.moveTo(xx, h * 0.08); c.lineTo(xx, h * 0.92);
      }
      for (var ry = 0; ry <= rows2; ry++) {
        var yyy = h * 0.08 + ry * ((h * 0.84) / rows2);
        c.moveTo(w * 0.02, yyy); c.lineTo(w * 0.98, yyy);
      }
      c.stroke();
    } else {
      c.moveTo(0, h * 0.7);
      for (var x2 = 0; x2 <= w; x2 += 5) {
        var y2 = h * 0.7 + Math.sin(x2 * 0.05) * (h * 0.12) - (x2 / w) * (h * 0.3);
        c.lineTo(x2, y2);
      }
      c.stroke();
    }
  }

  function drawAllMotifs() {
    document.querySelectorAll('.proj-motif').forEach(drawMotif);
  }
  drawAllMotifs();
  document.addEventListener('DOMContentLoaded', drawAllMotifs);
  new MutationObserver(drawAllMotifs).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  document.querySelectorAll('.legend-nav a').forEach(function (a) {
    var href = a.getAttribute('href').replace(/^\.\//, '');
    var here = location.pathname.split('/').pop() || 'index.html';
    if (href === here || (href === 'index.html' && here === '')) {
      a.setAttribute('aria-current', 'page');
    }
  });
})();
