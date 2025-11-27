// Generate random data with a linear trend
function generateData() {
  const data = [];
  const slope = Math.random() * 2 + 0.5;
  const intercept = Math.random() * 5;

  for (let x = 0; x < 20; x++) {
    const noise = (Math.random() - 0.5) * 4;
    const y = slope * x + intercept + noise;
    data.push({ x, y });
  }

  return { data, slope, intercept };
}

// Compute linear regression using least squares
function computeRegression(data) {
  const n = data.length;
  const sumX = data.reduce((a, p) => a + p.x, 0);
  const sumY = data.reduce((a, p) => a + p.y, 0);
  const sumXY = data.reduce((a, p) => a + p.x * p.y, 0);
  const sumXX = data.reduce((a, p) => a + p.x * p.x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

// Draw points and regression line
function draw(data, slope, intercept) {
  const canvas = document.getElementById("plotCanvas");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw points
  ctx.fillStyle = "black";
  data.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x * 20 + 30, 260 - p.y * 10, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw regression line
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.beginPath();

  const x1 = 0;
  const y1 = slope * x1 + intercept;
  const x2 = 20;
  const y2 = slope * x2 + intercept;

  ctx.moveTo(x1 * 20 + 30, 260 - y1 * 10);
  ctx.lineTo(x2 * 20 + 30, 260 - y2 * 10);
  ctx.stroke();
}

function refresh() {
  const { data } = generateData();
  const { slope, intercept } = computeRegression(data);

  draw(data, slope, intercept);

  document.getElementById("equation").textContent =
    `Best Fit Line: y = ${slope.toFixed(2)}x + ${intercept.toFixed(2)}`;
}

document.getElementById("generateBtn").addEventListener("click", refresh);

refresh();
