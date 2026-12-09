
    export function initCompanion() {
 const timers: ReturnType<typeof setTimeout>[] = [];
 const later = (fn: () => void, delay: number) => { const id = setTimeout(fn, delay); timers.push(id); return id };
      const C = document.getElementById('kirby-canvas') as HTMLCanvasElement;
      const ctx = C.getContext('2d')!;
      const W = 16, H = 16, SCALE = 4;
      C.style.width = (W * SCALE) + 'px';
      C.style.height = (H * SCALE) + 'px';

      const PAL: Record<number, string | null> = {
        0: null,
        1: '#ff7043',  // orange hood/body
        2: '#e64a19',  // dark orange feet
        3: '#ffdfc4',  // skin
        4: '#2d1b0e',  // eyes
        5: '#ffab91',  // blush
        6: '#e57373',  // mouth
      };

      const FRAME_OPEN = [
        0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,
        0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,
        0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,
        1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
        0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,
        0,1,1,1,3,3,3,3,3,3,3,3,1,1,1,0,
        0,1,1,3,3,4,3,3,3,3,4,3,3,1,1,0,
        0,1,1,3,5,3,3,3,3,3,3,5,3,1,1,0,
        0,1,1,3,3,3,3,6,6,3,3,3,3,1,1,0,
        0,1,1,1,3,3,3,3,3,3,3,3,1,1,1,0,
        0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,
        0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,
        0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,
        0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,
        0,0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,
        0,0,0,0,0,2,2,0,0,2,2,0,0,0,0,0,
      ];

      const FRAME_BLINK = FRAME_OPEN.slice();
      const r6 = 6 * W;
      FRAME_BLINK[r6+5] = 3; FRAME_BLINK[r6+10] = 3;
      const r7 = 7 * W;
      FRAME_BLINK[r7+4] = 4; FRAME_BLINK[r7+5] = 4;
      FRAME_BLINK[r7+10] = 4; FRAME_BLINK[r7+11] = 4;

      function drawFrame(data: number[]) {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < data.length; i++) {
          if (data[i] === 0) continue;
          ctx.fillStyle = PAL[data[i]]!;
          ctx.fillRect(i % W, Math.floor(i / W), 1, 1);
        }
      }

      let blinking = false;
      function tick() { drawFrame(blinking ? FRAME_BLINK : FRAME_OPEN); }

      function scheduleBlink() {
        later(() => {
          blinking = true; tick();
          later(() => { blinking = false; tick(); }, 120);
          later(() => {
            blinking = true; tick();
            later(() => { blinking = false; tick(); scheduleBlink(); }, 120);
          }, 200);
        }, 2500 + Math.random() * 2500);
      }

      tick();
      scheduleBlink();

      // speech bubble
      const bubbleEl = document.getElementById('kirby-bubble')!;
      const phrases = ['Hello!', 'zzZ...', '♪ ♫', 'Keep exploring!', '(╹ᗜ╹)', 'Happy researching!', '✧'];
      let pi = 0;
      const wrap = document.getElementById('kirby-wrap')!;
 const onClick = () => {
        pi = (pi + 1) % phrases.length;
        bubbleEl.textContent = phrases[pi];
        bubbleEl.classList.add('show');
        later(() => bubbleEl.classList.remove('show'), 1800);
      };
 wrap.addEventListener('click', onClick);
 return () => { timers.forEach(clearTimeout); wrap.removeEventListener('click', onClick) };
 }

    