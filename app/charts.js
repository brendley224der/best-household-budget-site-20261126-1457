// Small canvas charts for Hearth Ledger, drawn by hand — no chart library.
// donut: spending share by category. bars: income vs spending by month.

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const h = heightCss;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

export function drawDonut(canvas, slices) {
  // slices: [{label, value, color}] — values must sum > 0.
  const { ctx, w, h } = setupCanvas(canvas, 220);
  const total = slices.reduce((a, s) => a + s.value, 0);
  if (total <= 0) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet this month.', w / 2, h / 2);
    return;
  }
  const cx = w / 2;
  const cy = h / 2;
  const rOuter = Math.min(w, h) / 2 - 12;
  const rInner = rOuter * 0.62;
  let a = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    a += sweep;
  }
  // Punch the hole and label the middle.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1f2a24';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#6b7280';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent this month', cx, cy + 18);
}

export function drawBars(canvas, months) {
  // months: [{label, income, spent}]
  const { ctx, w, h } = setupCanvas(canvas, 240);
  const padL = 46;
  const padB = 26;
  const padT = 14;
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spent]));
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const slot = plotW / months.length;
  const barW = Math.min(26, slot / 3);

  ctx.strokeStyle = '#e3ddd2';
  ctx.lineWidth = 1;
  ctx.fillStyle = '#6b7280';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const y = padT + plotH - (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 12, y);
    ctx.stroke();
    ctx.fillText('$' + Math.round(v).toLocaleString('en-US'), padL - 6, y + 4);
  }

  months.forEach((m, i) => {
    const x0 = padL + slot * i + (slot - barW * 2 - 6) / 2;
    const yI = padT + plotH - (plotH * m.income) / max;
    const yS = padT + plotH - (plotH * m.spent) / max;
    ctx.fillStyle = '#2f6b4f';
    ctx.fillRect(x0, yI, barW, padT + plotH - yI);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(x0 + barW + 6, yS, barW, padT + plotH - yS);
    ctx.fillStyle = '#1f2a24';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.label, padL + slot * i + slot / 2, h - 8);
  });

  // Legend, drawn in the canvas so the chart reads on its own.
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#2f6b4f';
  ctx.fillRect(padL, 0, 10, 10);
  ctx.fillStyle = '#1f2a24';
  ctx.fillText('Income', padL + 15, 10);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(padL + 78, 0, 10, 10);
  ctx.fillStyle = '#1f2a24';
  ctx.fillText('Spent + saved', padL + 93, 10);
}
