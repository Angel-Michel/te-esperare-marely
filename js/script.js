/* ==========================================================================
   Script — Santuario Estelar: "Siempre Te Esperaré, Marely" ✨💖
   Aurora dinámica, Reproductor Vinilo con Letra, Constelación y Linternas
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ======================================================================
    // 1. CANVAS: AURORA BOREAL, ESTRELLAS, LINTERNAS FLOTANTES Y DESTELLOS
    // ======================================================================
    const canvas = document.getElementById('aurora-canvas');
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0;

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Estrellas de fondo
    const bgStars = Array.from({ length: 110 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.4 + 0.4,
        alpha: Math.random(),
        delta: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1)
    }));

    // Auroras suaves flotantes
    let auroraTime = 0;
    const auroraBlobs = [
        { color: 'rgba(255, 107, 157, 0.14)', radius: 340, speedX: 0.4, speedY: 0.3, phase: 0 },
        { color: 'rgba(94, 234, 212, 0.10)', radius: 380, speedX: -0.35, speedY: 0.25, phase: 2 },
        { color: 'rgba(139, 92, 246, 0.14)', radius: 400, speedX: 0.25, speedY: -0.3, phase: 4 }
    ];

    // Linternas flotantes (estilo Enredados)
    const lanterns = [];
    function spawnLantern(startX, startY, scale = 1) {
        lanterns.push({
            x: startX ?? Math.random() * width,
            y: startY ?? height + 40,
            vy: -(Math.random() * 0.7 + 0.65),
            swayAmp: Math.random() * 0.6 + 0.3,
            swayFreq: Math.random() * 0.015 + 0.008,
            phase: Math.random() * Math.PI * 2,
            scale: scale * (Math.random() * 0.35 + 0.75),
            alpha: 0.95
        });
    }

    // Algunas linternas ambientales iniciales
    for (let i = 0; i < 7; i++) {
        spawnLantern(Math.random() * window.innerWidth, Math.random() * window.innerHeight, 0.85);
    }

    // Destellos táctiles
    const sparks = [];
    function spawnSparks(x, y, count = 7) {
        const glyphs = ['✨', '💖', '✦', '🌸'];
        for (let i = 0; i < count; i++) {
            sparks.push({
                x, y,
                vx: (Math.random() - 0.5) * 4.5,
                vy: (Math.random() - 0.5) * 4.5 - 1.5,
                glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
                size: Math.random() * 10 + 11,
                alpha: 1
            });
        }
    }

    window.addEventListener('pointerdown', (e) => {
        spawnSparks(e.clientX, e.clientY, 5);
    });

    function drawLantern(l) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.scale(l.scale, l.scale);
        ctx.globalAlpha = l.alpha;

        // Halo exterior cálido
        const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 32);
        glow.addColorStop(0, 'rgba(255, 220, 120, 0.75)');
        glow.addColorStop(0.5, 'rgba(255, 130, 70, 0.25)');
        glow.addColorStop(1, 'rgba(255, 100, 50, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo de la linterna
        const bodyGrad = ctx.createLinearGradient(0, -14, 0, 12);
        bodyGrad.addColorStop(0, '#ff8a4c');
        bodyGrad.addColorStop(0.5, '#ffb74d');
        bodyGrad.addColorStop(1, '#fff3b0');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(-9, -12);
        ctx.lineTo(9, -12);
        ctx.lineTo(6, 12);
        ctx.lineTo(-6, 12);
        ctx.closePath();
        ctx.fill();

        // Llama inferior
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 9, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function renderCanvas() {
        ctx.clearRect(0, 0, width, height);
        auroraTime += 0.008;

        // Dibujar ondas de aurora boreal
        for (const blob of auroraBlobs) {
            const bx = width * 0.5 + Math.sin(auroraTime * blob.speedX + blob.phase) * (width * 0.32);
            const by = height * 0.38 + Math.cos(auroraTime * blob.speedY + blob.phase) * (height * 0.22);
            const grad = ctx.createRadialGradient(bx, by, 10, bx, by, blob.radius);
            grad.addColorStop(0, blob.color);
            grad.addColorStop(1, 'rgba(5, 6, 15, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(bx, by, blob.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Dibujar estrellas
        for (const s of bgStars) {
            s.alpha += s.delta;
            if (s.alpha > 1 || s.alpha < 0.15) s.delta = -s.delta;
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, Math.min(1, s.alpha))})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Actualizar y dibujar linternas
        for (let i = lanterns.length - 1; i >= 0; i--) {
            const l = lanterns[i];
            l.y += l.vy;
            l.x += Math.sin(l.y * l.swayFreq + l.phase) * l.swayAmp;
            if (l.y < -60) {
                if (lanterns.length <= 12) {
                    l.y = height + 40;
                    l.x = Math.random() * width;
                } else {
                    lanterns.splice(i, 1);
                    continue;
                }
            }
            drawLantern(l);
        }

        // Destellos
        for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.06;
            sp.alpha -= 0.024;
            if (sp.alpha <= 0) {
                sparks.splice(i, 1);
            } else {
                ctx.save();
                ctx.globalAlpha = sp.alpha;
                ctx.font = `${sp.size}px serif`;
                ctx.fillText(sp.glyph, sp.x, sp.y);
                ctx.restore();
            }
        }

        requestAnimationFrame(renderCanvas);
    }
    renderCanvas();


    // ======================================================================
    // 2. MOTOR MUSICAL POLIFÓNICO + LETRA SINCRONIZADA (WEB AUDIO API)
    // ======================================================================
    let audioCtx = null;
    let masterFilter = null;
    let delayNode = null;

    function ensureAudioEngine() {
        if (!audioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioCtx();

            // Filtro cálido + eco suave de salón para que el piano suene real
            masterFilter = audioCtx.createBiquadFilter();
            masterFilter.type = 'lowpass';
            masterFilter.frequency.value = 2600;

            delayNode = audioCtx.createDelay();
            delayNode.delayTime.value = 0.32;
            const delayFeedback = audioCtx.createGain();
            delayFeedback.gain.value = 0.28;
            const delayWet = audioCtx.createGain();
            delayWet.gain.value = 0.32;

            masterFilter.connect(audioCtx.destination);
            masterFilter.connect(delayNode);
            delayNode.connect(delayFeedback);
            delayFeedback.connect(delayNode);
            delayNode.connect(delayWet);
            delayWet.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    function playPianoVoice(freq, duration = 2.0, volume = 0.1, type = 'triangle') {
        if (!audioCtx || !masterFilter || !freq) return;
        const now = audioCtx.currentTime;

        const osc = audioCtx.createOscillator();
        const overtone = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const overGain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, now);
        overGain.gain.setValueAtTime(volume * 0.25, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(volume * 0.45, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        overtone.connect(overGain);
        overGain.connect(gain);
        gain.connect(masterFilter);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + duration);
        overtone.stop(now + duration);
    }

    function playChimeSound() {
        ensureAudioEngine();
        const chime = [523.25, 659.25, 783.99, 1046.50];
        chime.forEach((f, idx) => {
            setTimeout(() => playPianoVoice(f, 1.4, 0.09, 'sine'), idx * 80);
        });
    }

    // Canciones originales con acordes, melodía y letras sincronizadas
    const tracks = [
        {
            title: "Te Esperaré Siempre",
            artist: "Balada de Piano • Para Marely",
            stepMs: 420,
            chords: [
                [220.00, 329.63, 493.88], // Am9
                [174.61, 261.63, 440.00], // Fmaj7
                [261.63, 392.00, 587.33], // Cmaj9
                [196.00, 293.66, 493.88]  // G6
            ],
            // Melodía de 32 pasos (8 pasos por acorde)
            melody: [
                659.25, 587.33, 523.25, 493.88, 523.25, 659.25, 0, 523.25,
                698.46, 659.25, 523.25, 440.00, 523.25, 587.33, 0, 440.00,
                783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 0, 659.25,
                587.33, 493.88, 440.00, 392.00, 493.88, 587.33, 523.25, 0
            ],
            lyrics: [
                "Cada noche en silencio miro el reloj...",
                "Ilusionado por ver un mensaje tuyo llegar...",
                "Pero mi corazón jamás tiene prisa contigo...",
                "Porque cuando se ama de verdad, se sabe esperar.",
                "Esperaré tus palabras, tu risa y tu voz...",
                "Esperaré el momento de poder estar junto a ti...",
                "Te amo y te quiero con todo mi corazón, Marely...",
                "Aquí sigo, con mi luz encendida solo para ti 💖"
            ]
        },
        {
            title: "Bajo Tu Mismo Cielo",
            artist: "Nocturno Estelar • Para Marely",
            stepMs: 460,
            chords: [
                [174.61, 261.63, 329.63], // Fmaj7
                [196.00, 293.66, 392.00], // G6
                [164.81, 246.94, 392.00], // Em7
                [220.00, 329.63, 523.25]  // Am
            ],
            melody: [
                523.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440.00, 0,
                587.33, 698.46, 783.99, 698.46, 659.25, 587.33, 493.88, 0,
                659.25, 783.99, 880.00, 783.99, 698.46, 659.25, 587.33, 0,
                523.25, 587.33, 659.25, 880.00, 783.99, 659.25, 523.25, 0
            ],
            lyrics: [
                "Miramos las mismas estrellas cada noche...",
                "Aunque a veces estemos lejos el uno del otro...",
                "Nunca olvides lo valiosa y hermosa que eres...",
                "Mi cariño por ti no conoce distancias ni tiempos...",
                "Tómate todo el espacio que necesites hoy...",
                "Que aquí estaré para cuidarte y abrazarte mañana...",
                "Eres mi persona favorita en todo el universo...",
                "Siempre tuyo, con el alma entera: Ángel ✨"
            ]
        }
    ];

    let currentTrackIdx = 0;
    let isPlaying = false;
    let stepIndex = 0;
    let songTimer = null;

    const vinylDisc = document.getElementById('vinyl-disc');
    const tonearm = document.getElementById('tonearm');
    const visualizer = document.getElementById('visualizer-bars');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const miniMusicBtn = document.getElementById('mini-music-btn');
    const miniMusicText = document.getElementById('mini-music-text');
    const trackTitleEl = document.getElementById('track-title');
    const trackArtistEl = document.getElementById('track-artist');
    const progressFill = document.getElementById('song-progress-fill');
    const timeCurrentEl = document.getElementById('time-current');
    const timeTotalEl = document.getElementById('time-total');
    const lyricPrevEl = document.getElementById('lyric-prev');
    const lyricCurrentEl = document.getElementById('lyric-current');
    const lyricNextEl = document.getElementById('lyric-next');
    const trackPills = document.querySelectorAll('.track-pill');

    function formatSecs(sec) {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function updateLyricsDisplay(track, currentStep) {
        // Cada verso dura 8 pasos (~3.4 segs) y cicla sobre el total de versos
        const totalLyrics = track.lyrics.length;
        const barIdx = Math.floor(currentStep / 8) % totalLyrics;
        const prevIdx = (barIdx - 1 + totalLyrics) % totalLyrics;
        const nextIdx = (barIdx + 1) % totalLyrics;

        lyricPrevEl.textContent = currentStep < 8 ? "..." : track.lyrics[prevIdx];
        lyricCurrentEl.textContent = track.lyrics[barIdx];
        lyricNextEl.textContent = track.lyrics[nextIdx];
    }

    function playStep() {
        if (!isPlaying) return;
        const track = tracks[currentTrackIdx];
        const totalSteps = track.melody.length * 2; // 64 pasos = 1 ciclo completo de 8 versos
        const localStep = stepIndex % track.melody.length;

        // Tocar acorde en el inicio de cada compás de 8 pasos
        if (localStep % 8 === 0) {
            const chordIdx = Math.floor(localStep / 8) % track.chords.length;
            const chord = track.chords[chordIdx];
            chord.forEach((note, idx) => {
                setTimeout(() => {
                    if (isPlaying) playPianoVoice(note, 3.2, 0.055, 'sine');
                }, idx * 70);
            });
        }

        // Tocar nota de melodía
        const melFreq = track.melody[localStep];
        if (melFreq > 0) {
            playPianoVoice(melFreq, 1.5, 0.11, 'triangle');
        }

        // Actualizar progreso y letra
        const loopPos = stepIndex % totalSteps;
        const pct = ((loopPos + 1) / totalSteps) * 100;
        progressFill.style.width = `${pct}%`;

        const elapsedSecs = (loopPos * track.stepMs) / 1000;
        const totalSecs = (totalSteps * track.stepMs) / 1000;
        timeCurrentEl.textContent = formatSecs(elapsedSecs);
        timeTotalEl.textContent = formatSecs(totalSecs);

        updateLyricsDisplay(track, loopPos);
        stepIndex++;
    }

    function setPlayingState(play) {
        isPlaying = play;
        if (play) {
            ensureAudioEngine();
            vinylDisc.classList.add('playing');
            tonearm.classList.add('active');
            visualizer.classList.add('playing');
            playPauseBtn.textContent = '❚❚';
            miniMusicBtn.classList.add('playing');
            miniMusicText.textContent = 'Sonando';

            clearInterval(songTimer);
            playStep();
            songTimer = setInterval(playStep, tracks[currentTrackIdx].stepMs);
        } else {
            vinylDisc.classList.remove('playing');
            tonearm.classList.remove('active');
            visualizer.classList.remove('playing');
            playPauseBtn.textContent = '▶';
            miniMusicBtn.classList.remove('playing');
            miniMusicText.textContent = 'Reproducir';
            clearInterval(songTimer);
        }
    }

    function loadTrack(idx, autoPlay = true) {
        currentTrackIdx = (idx + tracks.length) % tracks.length;
        stepIndex = 0;
        const track = tracks[currentTrackIdx];
        trackTitleEl.textContent = track.title;
        trackArtistEl.textContent = track.artist;

        trackPills.forEach((pill, i) => pill.classList.toggle('active', i === currentTrackIdx));
        progressFill.style.width = '0%';
        timeCurrentEl.textContent = '0:00';
        const totalSecs = (track.melody.length * 2 * track.stepMs) / 1000;
        timeTotalEl.textContent = formatSecs(totalSecs);

        updateLyricsDisplay(track, 0);
        if (autoPlay) setPlayingState(true);
    }

    playPauseBtn.addEventListener('click', () => setPlayingState(!isPlaying));
    miniMusicBtn.addEventListener('click', () => setPlayingState(!isPlaying));
    document.getElementById('prev-track-btn').addEventListener('click', () => loadTrack(currentTrackIdx - 1, true));
    document.getElementById('next-track-btn').addEventListener('click', () => loadTrack(currentTrackIdx + 1, true));
    trackPills.forEach(pill => {
        pill.addEventListener('click', () => loadTrack(parseInt(pill.dataset.track, 10), true));
    });


    // ======================================================================
    // 3. INTRO CINEMATOGRÁFICA
    // ======================================================================
    const introOverlay = document.getElementById('intro-overlay');
    const enterBtn = document.getElementById('enter-sanctuary-btn');

    enterBtn.addEventListener('click', () => {
        ensureAudioEngine();
        playChimeSound();
        introOverlay.classList.add('hidden');
        // Iniciar nuestra canción automáticamente al entrar con su toque
        setTimeout(() => {
            setPlayingState(true);
        }, 450);
    });


    // ======================================================================
    // 4. CONSTELACIÓN INTERACTIVA DEL CORAZÓN (6 ESTRELLAS)
    // ======================================================================
    const starPromises = [
        {
            badge: "✨ ESTRELLA I • PACIENCIA INFINITA",
            title: "Respeto Tu Tiempo y Tu Espacio",
            text: "No quiero apresurarte nunca. Cuando necesites tu tiempo o estés concentrada en tus cosas, mi cariño permanecerá intacto esperando por ti."
        },
        {
            badge: "💬 ESTRELLA II • TU MENSAJE",
            title: "Cada Palabra Tuya Ilumina Mi Día",
            text: "No imaginas la alegría tan enorme que siento cada vez que veo tu nombre en mi pantalla. Esperaré cualquier mensaje tuyo con la ilusión del primer día."
        },
        {
            badge: "🫂 ESTRELLA III • ESTAR CONTIGO",
            title: "El Momento de Abrazarte Sin Prisas",
            text: "Sé que llegará el día en que podamos estar juntos, mirarnos a los ojos y reír sin tener que despedirnos pronto. Por ese momento vale la pena esperar toda la vida."
        },
        {
            badge: "❤️ ESTRELLA IV • AMOR SINCERO",
            title: "Te Amo Con Todo Mi Corazón",
            text: "No es un sentimiento pasajero ni una palabra vacía. Te quiero profundamente por tu alma noble, tu dulzura y por la mujer increíble que eres."
        },
        {
            badge: "🌷 ESTRELLA V • ADMIRACIÓN TOTAL",
            title: "Estoy Orgulloso de Quién Eres",
            text: "Admiro tus ganas de salir adelante, tu fuerza interior y la belleza con la que iluminas cada lugar al que llegas, Marely."
        },
        {
            badge: "♾️ ESTRELLA VI • PROMESA ETERNA",
            title: "Pase Lo Que Pase, Aquí Estoy",
            text: "¡Has iluminado todo el corazón de nuestra constelación! Recuerda siempre: te esperaré, te cuidaré y te amaré con todo mi corazón hoy y siempre."
        }
    ];

    const starNodes = document.querySelectorAll('.star-node');
    const litPath = document.getElementById('constellation-heart-lit');
    const progressCountEl = document.getElementById('stars-progress-count');
    const viewerBadge = document.getElementById('star-viewer-badge');
    const viewerTitle = document.getElementById('star-viewer-title');
    const viewerText = document.getElementById('star-viewer-text');

    let litStars = [];
    try {
        const saved = localStorage.getItem('marely_lit_stars');
        if (saved) litStars = JSON.parse(saved);
    } catch (e) {}

    function updateConstellationUi() {
        const total = starNodes.length;
        const count = litStars.length;
        progressCountEl.textContent = `${count} / ${total}`;

        // Trazar progresivamente el corazón SVG
        const maxDash = 800;
        const offset = maxDash - (maxDash * (count / total));
        litPath.style.strokeDashoffset = offset;

        starNodes.forEach((node, idx) => {
            node.classList.toggle('lit', litStars.includes(idx));
        });
    }

    starNodes.forEach((node) => {
        node.addEventListener('click', () => {
            const idx = parseInt(node.dataset.star, 10);
            playChimeSound();

            if (!litStars.includes(idx)) {
                litStars.push(idx);
                try {
                    localStorage.setItem('marely_lit_stars', JSON.stringify(litStars));
                } catch (e) {}
            }

            const data = starPromises[idx];
            viewerBadge.textContent = data.badge;
            viewerTitle.textContent = data.title;
            viewerText.textContent = data.text;

            const rect = node.getBoundingClientRect();
            spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);

            updateConstellationUi();

            // Si completó las 6 estrellas, lanzar celebración de linternas
            if (litStars.length === starNodes.length) {
                for (let k = 0; k < 5; k++) {
                    setTimeout(() => spawnLantern(Math.random() * width, height + 20, 1.15), k * 250);
                }
            }
        });
    });
    updateConstellationUi();


    // ======================================================================
    // 5. LANZAR LINTERNAS AL CIELO
    // ======================================================================
    const lanternQuotes = [
        '"Te amo y te quiero con todo mi corazón, Marely."',
        '"Cada luz en este cielo lleva una sonrisa pensada para ti."',
        '"Esperaré tu mensaje hoy, mañana y los días que necesites."',
        '"Mi lugar seguro y favorito en el mundo entero eres tú."',
        '"Que nunca te falte paz, alegría y la certeza de cuánto te amo."',
        '"Esperaré poder estar contigo, sin prisas, con todo mi amor."'
    ];

    let lanternCount = 0;
    try {
        lanternCount = parseInt(localStorage.getItem('marely_lantern_count') || '0', 10);
    } catch (e) {}

    const launchBtn = document.getElementById('launch-lantern-btn');
    const lanternCountEl = document.getElementById('lantern-count');
    const lanternQuoteEl = document.getElementById('lantern-floating-quote');
    lanternCountEl.textContent = lanternCount;

    launchBtn.addEventListener('click', () => {
        playChimeSound();
        lanternCount++;
        lanternCountEl.textContent = lanternCount;
        try {
            localStorage.setItem('marely_lantern_count', String(lanternCount));
        } catch (e) {}

        const rect = launchBtn.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top;

        spawnLantern(originX + (Math.random() - 0.5) * 80, originY, 1.25);
        spawnSparks(originX, originY, 10);

        const q = lanternQuotes[lanternCount % lanternQuotes.length];
        lanternQuoteEl.textContent = q;
    });

});
