// ===== MEMBER DATA =====
// 'eliminated' = đã may mắn (không thể bật lại)
// 'visible' = có hiển thị trên vòng quay không (toggle on/off)
const MEMBERS = [
    { id: 1,  name: "Khanh",  eliminated: false, visible: true, weight: 1 },
    { id: 2,  name: "Lực",    eliminated: false, visible: true, weight: 1 },
    { id: 3,  name: "Khoa",   eliminated: false, visible: true, weight: 1 },
    { id: 4,  name: "Thái",   eliminated: false, visible: true, weight: 1 },
    { id: 5,  name: "Châu",   eliminated: false, visible: true, weight: 1 },
    { id: 6,  name: "Duy",    eliminated: false, visible: true, weight: 1 },
    { id: 7,  name: "Hường",  eliminated: false, visible: true, weight: 1 },
    { id: 8,  name: "Dén",    eliminated: false, visible: true, weight: 1 },
    { id: 9,  name: "Minh",   eliminated: false, visible: true, weight: 1 },
    { id: 10, name: "Thoa",   eliminated: false, visible: true, weight: 1 },
    { id: 11, name: "Liên",   eliminated: false, visible: true, weight: 1 },
    { id: 12, name: "Tươi",   eliminated: false, visible: true, weight: 1 },
    { id: 13, name: "My",     eliminated: true,  visible: false, weight: 0 },
    { id: 14, name: "Bình",   eliminated: true,  visible: false, weight: 0 },
    { id: 15, name: "Huệ",    eliminated: true,  visible: false, weight: 0 },
];

// ===== COLOR PALETTES FOR WHEEL SEGMENTS =====
const SEGMENT_COLORS = [
    { bg: '#6366f1', text: '#fff' },  // Indigo
    { bg: '#3b82f6', text: '#fff' },  // Blue
    { bg: '#06b6d4', text: '#fff' },  // Cyan
    { bg: '#10b981', text: '#fff' },  // Emerald
    { bg: '#f59e0b', text: '#fff' },  // Amber (changed from #1a0a2e)
    { bg: '#ef4444', text: '#fff' },  // Red
    { bg: '#ec4899', text: '#fff' },  // Pink
    { bg: '#8b5cf6', text: '#fff' },  // Violet
    { bg: '#14b8a6', text: '#fff' },  // Teal
    { bg: '#f97316', text: '#fff' },  // Orange
    { bg: '#a855f7', text: '#fff' },  // Purple
    { bg: '#0ea5e9', text: '#fff' },  // Sky
    { bg: '#22c55e', text: '#fff' },  // Green
    { bg: '#e11d48', text: '#fff' },  // Rose
    { bg: '#eab308', text: '#fff' },  // Yellow (changed from #1a0a2e)
];

// ===== AVATAR GRADIENTS =====
const AVATAR_GRADIENTS = [
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #3b82f6, #06b6d4)',
    'linear-gradient(135deg, #06b6d4, #10b981)',
    'linear-gradient(135deg, #10b981, #34d399)',
    'linear-gradient(135deg, #f59e0b, #fbbf24)',
    'linear-gradient(135deg, #ef4444, #f97316)',
    'linear-gradient(135deg, #ec4899, #f472b6)',
    'linear-gradient(135deg, #8b5cf6, #a855f7)',
    'linear-gradient(135deg, #14b8a6, #06b6d4)',
    'linear-gradient(135deg, #f97316, #fb923c)',
    'linear-gradient(135deg, #a855f7, #c084fc)',
    'linear-gradient(135deg, #0ea5e9, #38bdf8)',
    'linear-gradient(135deg, #22c55e, #4ade80)',
    'linear-gradient(135deg, #e11d48, #f43f5e)',
    'linear-gradient(135deg, #eab308, #facc15)',
];

// ===== STATE =====
let isSpinning = false;
let currentRotation = 0;
let spinHistory = [];

// ===== CANVAS SETUP =====
const canvas = document.getElementById('wheel-canvas');
const ctx = canvas.getContext('2d');

function initCanvas() {
    const wrapper = document.querySelector('.wheel-wrapper');
    // Ring inner diameter = wrapperW + 36 (ring total) - 14*2 (border) = wrapperW + 8
    // Canvas = ring inner diameter so segments fill to ring edge
    const size = wrapper.clientWidth + 8;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);
    resizeRing();
}

function resizeRing() {
    const wrapper = document.querySelector('.wheel-wrapper');
    const ring = document.querySelector('.wheel-outer-ring');
    if (!wrapper || !ring) return;
    // Ring = wrapper + 14px border each side = wrapper + 28 + small gap 8 = wrapper + 36
    const ringSize = wrapper.clientWidth + 36;
    ring.style.width = ringSize + 'px';
    ring.style.height = ringSize + 'px';
}

// ===== GET VISIBLE MEMBERS FOR WHEEL =====
function getWheelMembers() {
    return MEMBERS.filter(m => m.visible && !m.eliminated);
}

function drawWheel(rotation = 0, progress = 0) {
    const wrapper = document.querySelector('.wheel-wrapper');
    // Use same size as initCanvas: ring inner diameter = wrapperW + 8
    const size = wrapper.clientWidth + 8;
    const cx = size / 2;
    const cy = size / 2;
    // radius fills to inner edge of gold ring, leave 2px gap
    const radius = size / 2 - 2;

    const ring = document.querySelector('.wheel-outer-ring');
    if (ring) {
        ring.style.transform = `translate(-50%, -50%) rotate(0rad)`;
    }

    const wheelMembers = getWheelMembers();

    ctx.clearRect(0, 0, size, size);

    // If no members visible, draw empty wheel
    if (wheelMembers.length === 0) {
        ctx.save();
        ctx.translate(cx, cy);

        // Empty wheel base with casino dark felt
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        const emptyBase = ctx.createRadialGradient(0, -40, 20, 0, 0, radius);
        emptyBase.addColorStop(0, '#2a1060');
        emptyBase.addColorStop(1, '#0f0520');
        ctx.fillStyle = emptyBase;
        ctx.fill();
        ctx.strokeStyle = 'rgba(218,165,32,0.25)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Empty text
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = `bold 14px 'Times New Roman', serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Chưa có ai tham gia', 0, 0);


        ctx.restore();
        return;
    }

    const totalWeight = wheelMembers.reduce((sum, m) => sum + m.weight, 0);

    // If total weight is 0 (all set to 0), don't draw segments
    if (totalWeight === 0) {
        ctx.restore();
        return;
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    // ================================================================
    // PASS 0 — Global drop shadow (entire wheel casts deep shadow)
    // ================================================================
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 16;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#0f0520';
    ctx.fill();
    ctx.restore();

    // ================================================================
    // PASS 1 — 3D Side Wall Extrusion (casino wheel bevel depth)
    // ================================================================
    const extrudeDepth = 16;
    let currentAngle = -Math.PI / 2;

    wheelMembers.forEach((member) => {
        if (member.weight === 0) return;
        const segmentAngle = (member.weight / totalWeight) * 2 * Math.PI;
        const gapRad = Math.min((Math.PI / 180) * 1.8, segmentAngle * 0.12);
        const startA = currentAngle + gapRad;
        const endA   = currentAngle + segmentAngle - gapRad;
        const globalIndex = MEMBERS.findIndex(m => m.id === member.id);
        const color = SEGMENT_COLORS[globalIndex % SEGMENT_COLORS.length];

        const sx = Math.cos(startA) * radius;
        const sy = Math.sin(startA) * radius;
        const ex = Math.cos(endA) * radius;
        const ey = Math.sin(endA) * radius;

        // Side wall: outer-top-arc → down → outer-bottom-arc → back
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.arc(0, 0, radius, startA, endA);
        ctx.lineTo(ex, ey + extrudeDepth);
        ctx.arc(0, extrudeDepth, radius, endA, startA, true);
        ctx.closePath();

        // Wall gradient: lighter near top face, very dark at base
        const wallGrad = ctx.createLinearGradient(0, -radius, 0, extrudeDepth);
        wallGrad.addColorStop(0, darkenColor(color.bg, 35));
        wallGrad.addColorStop(1, darkenColor(color.bg, 72));
        ctx.fillStyle = wallGrad;
        ctx.fill();

        currentAngle += segmentAngle;
    });

    // ================================================================
    // PASS 2 — Main Segment Faces (overhead directional lighting)
    // ================================================================
    currentAngle = -Math.PI / 2;

    wheelMembers.forEach((member) => {
        if (member.weight === 0) return;
        const segmentAngle = (member.weight / totalWeight) * 2 * Math.PI;
        const gapRad = Math.min((Math.PI / 180) * 1.8, segmentAngle * 0.12);
        const startA = currentAngle + gapRad;
        const endA   = currentAngle + segmentAngle - gapRad;
        const globalIndex = MEMBERS.findIndex(m => m.id === member.id);
        const color = SEGMENT_COLORS[globalIndex % SEGMENT_COLORS.length];

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, startA, endA);
        ctx.closePath();

        // Overhead light from top-left corner (simulates casino spotlight)
        const grad = ctx.createRadialGradient(
            -radius * 0.22, -radius * 0.38, 0,
            0, 0, radius * 1.05
        );
        grad.addColorStop(0,    lightenColor(color.bg, 40));
        grad.addColorStop(0.28, lightenColor(color.bg, 16));
        grad.addColorStop(0.58, color.bg);
        grad.addColorStop(1,    darkenColor(color.bg, 30));
        
        ctx.fillStyle = grad;
        ctx.fill();

        currentAngle += segmentAngle;
    });

    // ================================================================
    // PASS 3 — Outer Bevel Highlight Strip (top-lit sheen on rim)
    // ================================================================
    currentAngle = -Math.PI / 2;

    wheelMembers.forEach((member) => {
        if (member.weight === 0) return;
        const segmentAngle = (member.weight / totalWeight) * 2 * Math.PI;
        const gapRad = Math.min((Math.PI / 180) * 1.8, segmentAngle * 0.12);
        const startA = currentAngle + gapRad;
        const endA   = currentAngle + segmentAngle - gapRad;

        // Outer bright highlight strip
        ctx.beginPath();
        ctx.arc(0, 0, radius - 2.5, startA, endA);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
        ctx.lineWidth = 5;
        ctx.stroke();

        // Inner secondary specular line
        ctx.beginPath();
        ctx.arc(0, 0, radius - 7, startA, endA);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        currentAngle += segmentAngle;
    });

    // ================================================================
    // PASS 4 — Gold Metallic Dividers
    // ================================================================
    currentAngle = -Math.PI / 2;

    wheelMembers.forEach((member) => {
        if (member.weight === 0) return;
        const segmentAngle = (member.weight / totalWeight) * 2 * Math.PI;
        const x2 = Math.cos(currentAngle) * radius;
        const y2 = Math.sin(currentAngle) * radius;

        // Main gold divider
        const divGrad = ctx.createLinearGradient(0, 0, x2, y2);
        divGrad.addColorStop(0,    'rgba(255, 215, 0, 0.05)');
        divGrad.addColorStop(0.2,  'rgba(255, 215, 0, 0.88)');
        divGrad.addColorStop(0.55, 'rgba(218, 165, 32, 0.80)');
        divGrad.addColorStop(0.8,  'rgba(255, 215, 0, 0.60)');
        divGrad.addColorStop(1,    'rgba(255, 215, 0, 0.20)');
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = divGrad;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Specular white glint beside divider
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = 'rgba(255, 255, 210, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        currentAngle += segmentAngle;
    });

    // ================================================================
    // PASS 5 — Embossed Text Labels (name + percentage)
    // ================================================================
    currentAngle = -Math.PI / 2;

    wheelMembers.forEach((member) => {
        if (member.weight === 0) return;
        const segmentAngle = (member.weight / totalWeight) * 2 * Math.PI;
        const gapRad = Math.min((Math.PI / 180) * 1.8, segmentAngle * 0.12);
        const startA = currentAngle + gapRad;
        const globalIndex = MEMBERS.findIndex(m => m.id === member.id);
        const color = SEGMENT_COLORS[globalIndex % SEGMENT_COLORS.length];

        ctx.save();
        const textAngle = startA + segmentAngle / 2;
        ctx.rotate(textAngle);

        const fontSize = getTextSize(member.name, wheelMembers.length);
        const textX = radius - 18;
        const displayName = truncateText(member.name, 8);
        const pctVal = (member.weight / totalWeight) * 100;
        const pctText = pctVal.toFixed(1) + '%';

        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';

        // Name: embossed (dark shadow offset + bright fill)
        ctx.font = `bold ${fontSize}px 'Times New Roman', serif`;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.fillText(displayName, textX + 1, -5);
        ctx.fillStyle = color.text;
        ctx.fillText(displayName, textX, -6);

        // Percentage: cream/white with shadow
        ctx.font = `bold ${Math.max(10, fontSize - 2)}px 'Times New Roman', serif`;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillText(pctText, textX + 1, 9);
        ctx.fillStyle = 'rgba(255, 255, 220, 0.95)';
        ctx.fillText(pctText, textX, 8);

        ctx.restore();
        currentAngle += segmentAngle;
    });

    // ================================================================
    // PASS 6 — Vignette Overlay (depth darkening at rim)
    // ================================================================
    const vigGrad = ctx.createRadialGradient(0, 0, radius * 0.62, 0, 0, radius);
    vigGrad.addColorStop(0, 'transparent');
    vigGrad.addColorStop(1, 'rgba(0, 0, 0, 0.24)');
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = vigGrad;
    ctx.fill();

    // ================================================================
    // PASS 7 — Inner Chrome Gold Ring (surrounds center button)
    // ================================================================
    const innerRingR = 62;

    // Deep recessed shadow inset around ring
    const ringShadow = ctx.createRadialGradient(0, 0, innerRingR - 15, 0, 0, innerRingR + 8);
    ringShadow.addColorStop(0, 'rgba(0, 0, 0, 0.80)');
    ringShadow.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(0, 0, innerRingR + 6, 0, Math.PI * 2);
    ctx.fillStyle = ringShadow;
    ctx.fill();

    // Gold chrome ring — multi-stop metallic sheen
    ctx.beginPath();
    ctx.arc(0, 0, innerRingR, 0, Math.PI * 2);
    const goldRing = ctx.createLinearGradient(-innerRingR, -innerRingR, innerRingR, innerRingR);
    goldRing.addColorStop(0,    '#FFFACD');
    goldRing.addColorStop(0.12, '#FFD700');
    goldRing.addColorStop(0.30, '#DAA520');
    goldRing.addColorStop(0.50, '#8B6914');
    goldRing.addColorStop(0.68, '#DAA520');
    goldRing.addColorStop(0.86, '#FFD700');
    goldRing.addColorStop(1,    '#FFFACD');
    ctx.strokeStyle = goldRing;
    ctx.lineWidth = 11;
    ctx.stroke();

    // Specular highlight arc (top-left of ring)
    ctx.beginPath();
    ctx.arc(0, 0, innerRingR, Math.PI * 1.2, Math.PI * 1.78);
    ctx.strokeStyle = 'rgba(255, 255, 220, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.restore();
}

// ===== HELPER FUNCTIONS =====
function getTextSize(name, totalSegments) {
    if (totalSegments > 12) return 12;
    if (totalSegments > 8) return 14;
    if (totalSegments > 5) return 16;
    return 18;
}

function truncateText(text, maxLen) {
    return text.length > maxLen ? text.substring(0, maxLen) + '..' : text;
}

function lightenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return `rgb(${R},${G},${B})`;
}

function darkenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, (num >> 16) - amt);
    const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
    const B = Math.max(0, (num & 0x0000FF) - amt);
    return `rgb(${R},${G},${B})`;
}

// ===== TOGGLE MEMBER VISIBILITY =====
function toggleMember(memberId) {
    if (isSpinning) return;

    const member = MEMBERS.find(m => m.id === memberId);
    if (!member || member.eliminated) return;

    member.visible = !member.visible;
    currentRotation = 0;
    renderMembers();
    drawWheel(0);
}

// ===== SPIN LOGIC =====
function spinWheel() {
    if (isSpinning) return;

    const wheelMembers = getWheelMembers();
    if (wheelMembers.length === 0) {
        showToast('Chưa có thành viên nào trên vòng quay!');
        return;
    }
    if (wheelMembers.length === 1) {
        showToast('Cần ít nhất 2 thành viên để quay!');
        return;
    }

    const totalWeight = wheelMembers.reduce((sum, m) => sum + m.weight, 0);
    if (totalWeight === 0) {
        showToast('Tất cả thành viên đang có tỉ lệ 0%!');
        return;
    }

    isSpinning = true;
    const spinBtn = document.getElementById('spin-btn');
    spinBtn.disabled = true;
    spinBtn.querySelector('.spin-text').textContent = '...';

    // Pick random winner from visible members based on weight
    const randomVal = Math.random() * totalWeight;
    let accumulatedWeight = 0;
    let winnerIndex = 0;

    for (let i = 0; i < wheelMembers.length; i++) {
        accumulatedWeight += wheelMembers[i].weight;
        if (randomVal <= accumulatedWeight) {
            winnerIndex = i;
            break;
        }
    }
    const winner = wheelMembers[winnerIndex];

    // Calculate target rotation
    let currentA = 0;
    let winnerStart = 0;
    let winnerAngle = 0;
    for (let i = 0; i < wheelMembers.length; i++) {
        let ang = (wheelMembers[i].weight / totalWeight) * 360;
        if (i === winnerIndex) {
            winnerStart = currentA;
            winnerAngle = ang;
            break;
        }
        currentA += ang;
    }

    // The pointer is at the top (12 o'clock). We need the winning segment to end up there.
    const segmentCenter = winnerStart + (winnerAngle / 2);
    const targetAngle = 360 - segmentCenter;

    // Add extra full rotations for drama (10-14 full spins)
    const extraSpins = (10 + Math.floor(Math.random() * 5)) * 360;
    const totalRotation = extraSpins + targetAngle;

    // Add some randomness within the segment (keep it within 80% of segment to not land on border)
    const jitter = (Math.random() - 0.5) * winnerAngle * 0.8;

    const finalRotation = currentRotation + totalRotation + jitter;

    // Animate the spin (8 seconds total for dramatic ending)
    animateSpin(currentRotation, finalRotation, 8000, () => {
        currentRotation = finalRotation % (360 * 100);
        isSpinning = false;
        spinBtn.disabled = false;
        spinBtn.querySelector('.spin-text').textContent = 'QUAY';

        // Show result
        showResult(winner);

        // Add to history
        addToHistory(winner);
    });
}

function animateSpin(fromDeg, toDeg, duration, callback) {
    const startTime = performance.now();
    let prevTime = startTime;
    let prevDeg = fromDeg;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out Quintic (power of 5) for highly dramatic, very slow deceleration at the end
        const eased = 1 - Math.pow(1 - progress, 5);

        const currentDeg = fromDeg + (toDeg - fromDeg) * eased;
        const radians = (currentDeg * Math.PI) / 180;

        drawWheel(radians, progress);

        const timeDiff = currentTime - prevTime;
        let speed = 0;
        if (timeDiff > 0) {
            speed = Math.abs(currentDeg - prevDeg) / timeDiff; // degrees per ms
        }
        prevDeg = currentDeg;
        prevTime = currentTime;

        // Stop early if rotation speed drops below 0.001 degrees per ms (1 degree per second)
        // This ensures the extremely slow ending is fully visible before popping the result.
        if (progress < 1 && !(progress > 0.5 && speed < 0.001)) {
            requestAnimationFrame(animate);
        } else {
            // Force final rotation and stop
            drawWheel((toDeg * Math.PI) / 180, 1.0);
            callback();
        }
    }

    requestAnimationFrame(animate);
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    // Remove any existing toast
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-hide');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// ===== RESULT POPUP =====
function showResult(member) {
    const display = document.getElementById('result-display');
    const nameEl = document.getElementById('result-name');
    nameEl.textContent = member.name;

    const emojiEl = document.querySelector('.result-emoji');
    const maleNames = ['Duy', 'Thái', 'Khoa', 'Lực', 'Khanh', 'Minh'];
    if (maleNames.includes(member.name)) {
        emojiEl.textContent = '🏆';
    } else {
        emojiEl.textContent = '🎉';
    }

    display.classList.add('show');
    launchConfetti();
}

function closeResult() {
    const display = document.getElementById('result-display');
    display.classList.remove('show');
    // Redraw wheel to reflect the removed winner
    currentRotation = 0;
    drawWheel(0);
}

// ===== HISTORY / TROPHY =====
function addToHistory(member) {
    // Tự động tắt (ngưng active) thành viên vừa trúng giải để họ "lãnh cúp"
    const winnerObj = MEMBERS.find(m => m.id === member.id);
    if (winnerObj) {
        winnerObj.visible = false;
    }
    
    // Cập nhật lại danh sách thành viên (UI)
    renderMembers();
}

function openHistoryModal() {
    if (isSpinning) return;
    renderHistory();
    document.getElementById('history-modal').classList.add('show');
}

function closeHistoryModal() {
    document.getElementById('history-modal').classList.remove('show');
}

function renderHistory() {
    const container = document.getElementById('history-list');
    
    // Những người đã lãnh cúp là những người không active (bị tắt) hoặc đã eliminated
    const cupWinners = MEMBERS.filter(m => !m.visible || m.eliminated);

    if (cupWinners.length === 0) {
        container.innerHTML = '<div class="history-empty">Chưa có ai nhận cúp</div>';
        return;
    }

    container.innerHTML = cupWinners.map((member, idx) => `
        <div class="history-item" style="animation-delay: ${idx * 0.05}s">
            <div class="history-round" style="background: rgba(251, 191, 36, 0.2); border-color: rgba(251, 191, 36, 0.5); color: #fbbf24;">
                ${member.name.charAt(0).toUpperCase()}
            </div>
            <div class="history-info">
                <div class="history-name">${member.name}</div>
                <div class="history-time" style="color: #fbbf24; opacity: 0.9;">Đã nhận cúp vàng 🏆</div>
            </div>
            <div class="history-trophy">🏅</div>
        </div>
    `).join('');
}

// ===== MEMBERS LIST WITH TOGGLES =====
function renderMembers() {
    const scrollContainer = document.getElementById('members-scroll');
    const countEl = document.getElementById('member-count');
    const visibleCount = getWheelMembers().length;
    const total = MEMBERS.length;
    const eliminatedCount = MEMBERS.filter(m => m.eliminated).length;

    countEl.textContent = `${visibleCount} trên vòng quay`;

    // Separate active and eliminated members
    const activeList = MEMBERS.filter(m => !m.eliminated);
    const eliminatedList = MEMBERS.filter(m => m.eliminated);

    let html = '';

    // Active members - toggle cards
    activeList.forEach((member, i) => {
        const isOn = member.visible;
        const gradient = AVATAR_GRADIENTS[MEMBERS.indexOf(member) % AVATAR_GRADIENTS.length];
        const initial = member.name.charAt(0).toUpperCase();

        html += `
            <div class="toggle-card ${isOn ? 'on' : 'off'}" onclick="toggleMember(${member.id})" id="toggle-card-${member.id}">
                <div class="toggle-card-avatar" style="background: ${isOn ? gradient : 'linear-gradient(135deg, #374151, #4b5563)'}">
                    ${initial}
                </div>
                <div class="toggle-card-name">${member.name}</div>
                <div class="toggle-switch ${isOn ? 'active' : ''}">
                    <div class="toggle-track">
                        <div class="toggle-thumb"></div>
                    </div>
                </div>
            </div>
        `;
    });

    // Eliminated members - locked cards
    eliminatedList.forEach((member, i) => {
        const initial = member.name.charAt(0).toUpperCase();
        html += `
            <div class="toggle-card eliminated" id="toggle-card-${member.id}">
                <div class="toggle-card-avatar" style="background: linear-gradient(135deg, #374151, #4b5563)">
                    ${initial}
                </div>
                <div class="toggle-card-name">${member.name}</div>
                <div class="toggle-badge-lucky">🏆</div>
            </div>
        `;
    });

    scrollContainer.innerHTML = html;
}

// ===== LED DOTS ON OUTER RING =====
function createLEDs() {
    const ring = document.querySelector('.wheel-outer-ring');
    if (ring) {
        ring.querySelectorAll('.led-dot').forEach(el => el.remove());
    }
}

// ===== CONFETTI =====
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiParticles = [];
let confettiAnimating = false;

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function launchConfetti() {
    resizeConfetti();
    confettiParticles = [];

    const colors = ['#fbbf24', '#ec4899', '#8b5cf6', '#06b6d4', '#22c55e', '#ef4444', '#f97316', '#3b82f6'];

    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            speedX: (Math.random() - 0.5) * 4,
            speedY: Math.random() * 3 + 2,
            opacity: 1,
            decay: Math.random() * 0.005 + 0.002,
        });
    }

    if (!confettiAnimating) {
        confettiAnimating = true;
        animateConfetti();
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = false;

    confettiParticles.forEach(p => {
        if (p.opacity <= 0) return;
        alive = true;

        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.globalAlpha = Math.max(0, p.opacity);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        confettiCtx.restore();
    });

    if (alive) {
        requestAnimationFrame(animateConfetti);
    } else {
        confettiAnimating = false;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

// ===== SETTINGS LOGIC =====
let tempPcts = {};

function openSettings() {
    if (isSpinning) return;
    const activeList = MEMBERS.filter(m => !m.eliminated && m.visible);
    const totalW = activeList.reduce((sum, m) => sum + m.weight, 0);
    
    if (activeList.length > 0) {
        let sum = 0; // sum in units of 0.1%
        activeList.forEach((m, idx) => {
            if (idx === activeList.length - 1) {
                tempPcts[m.id] = Math.max(0, 1000 - sum) / 10;
            } else {
                const pct = totalW > 0 ? (m.weight / totalW) * 100 : 100 / activeList.length;
                const roundedPct = Math.round(pct * 10) / 10;
                tempPcts[m.id] = roundedPct;
                sum += Math.round(roundedPct * 10);
            }
        });
    }
    renderSettings();
    document.getElementById('settings-modal').classList.add('show');
}

function closeSettings() {
    document.getElementById('settings-modal').classList.remove('show');
}

function renderSettings() {
    const listEl = document.getElementById('settings-list');
    const activeList = MEMBERS.filter(m => !m.eliminated && m.visible);
    
    if (activeList.length === 0) {
        listEl.innerHTML = '<div style="text-align:center; padding: 20px; color: rgba(255,255,255,0.5)">Không có thành viên nào đang hiển thị trên vòng quay.</div>';
        return;
    }
    
    const totalPct = activeList.reduce((sum, m) => sum + (tempPcts[m.id] || 0), 0);

    listEl.innerHTML = activeList.map(member => {
        const pct = tempPcts[member.id] || 0;
        const gradient = AVATAR_GRADIENTS[MEMBERS.indexOf(member) % AVATAR_GRADIENTS.length];
        const initial = member.name.charAt(0).toUpperCase();

        return `
            <div class="setting-item">
                <div class="setting-user-info">
                    <div class="setting-avatar" style="background: ${gradient}">${initial}</div>
                    <div class="setting-name">${member.name}</div>
                </div>
                <div class="setting-input-wrapper">
                    <input type="number" id="input-pct-${member.id}" class="setting-input" min="0" max="100" step="0.1" value="${pct.toFixed(1)}" 
                           oninput="updatePct(${member.id}, this.value)">
                    <div class="setting-pct" id="pct-${member.id}">%</div>
                </div>
            </div>
        `;
    }).join('');
    
    updateTotalDisplay(totalPct);
}

function updateTotalDisplay(total) {
    let el = document.getElementById('settings-total');
    if (!el) {
        el = document.createElement('div');
        el.id = 'settings-total';
        el.style.cssText = 'text-align:right; padding: 8px 4px 0; font-size: 0.9rem; font-weight: bold;';
        document.getElementById('settings-list').after(el);
    }
    const isExactly100 = Math.abs(total - 100) < 0.05;
    el.style.color = isExactly100 ? '#34d399' : '#f87171';
    el.textContent = `Tổng: ${total.toFixed(1)}% ${isExactly100 ? '✅' : '(cần bằng 100%)'}`;
}

function updatePct(id, val) {
    let num = parseFloat(val);
    if (isNaN(num)) num = 0;
    
    num = Math.round(num * 10) / 10;
    
    if (num > 100) {
        num = 100;
        const activeInput = document.getElementById('input-pct-' + id);
        if (activeInput) activeInput.value = (100).toFixed(1);
    } else if (num < 0) {
        num = 0;
        const activeInput = document.getElementById('input-pct-' + id);
        if (activeInput) activeInput.value = (0).toFixed(1);
    }
    
    const activeList = MEMBERS.filter(m => !m.eliminated && m.visible);
    
    if (activeList.length <= 1) {
        if (activeList.length === 1) {
            tempPcts[activeList[0].id] = 100;
            const inputEl = document.getElementById('input-pct-' + activeList[0].id);
            if (inputEl) inputEl.value = (100).toFixed(1);
        }
        updateTotalDisplay(100);
        return;
    }
    
    tempPcts[id] = num;
    
    const otherMembers = activeList.filter(m => m.id !== id);
    const remaining = 100 - num;
    
    const K = otherMembers.length;
    const remainingUnits = Math.round(remaining * 10);
    const baseShareUnits = Math.floor(remainingUnits / K);
    const remUnits = remainingUnits % K;
    
    otherMembers.forEach((m, idx) => {
        const share = (baseShareUnits + (idx < remUnits ? 1 : 0)) / 10;
        tempPcts[m.id] = share;
        const inputEl = document.getElementById('input-pct-' + m.id);
        if (inputEl) {
            inputEl.value = share.toFixed(1);
        }
    });
    
    const totalPct = activeList.reduce((sum, m) => sum + (tempPcts[m.id] || 0), 0);
    updateTotalDisplay(totalPct);
}

function saveSettings() {
    const activeList = MEMBERS.filter(m => !m.eliminated && m.visible);
    const totalPct = activeList.reduce((sum, m) => sum + (tempPcts[m.id] || 0), 0);
    
    if (totalPct <= 0) {
        showToast('Tổng % phải lớn hơn 0!');
        return;
    }
    
    activeList.forEach(m => {
        if (tempPcts[m.id] !== undefined) {
            m.weight = tempPcts[m.id];
        } else {
            m.weight = 0;
        }
    });
    
    closeSettings();
    showToast('Đã cập nhật tỉ lệ vòng quay!');
    currentRotation = 0;
    drawWheel(0);
}

// ===== INITIALIZATION =====
function init() {
    initCanvas();
    drawWheel(0);
    renderMembers();
    renderHistory();
    createLEDs();

    window.addEventListener('resize', () => {
        resizeConfetti();
    });
}

document.addEventListener('DOMContentLoaded', init);
