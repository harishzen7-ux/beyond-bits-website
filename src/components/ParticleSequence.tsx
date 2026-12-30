import React, { useEffect, useRef, useState } from 'react';

type Phase = 'intro' | 'centering' | 'centered' | 'morphing' | 'holding' | 'flight' | 'docked';
type DrawFrame = (progress: number, time: number, dpr: number, scale: number) => void;

interface ParticleSequenceProps {
  children: React.ReactNode;
  onDocked: () => void;
}

interface CanvasParticle {
  u: number;
  v: number;
  color: string;
  x: number;
  y: number;
  z: number;
  seed: number;
  phase: number;
}

const STRIDE = 12;
const FIRST_VISIBLE_PROGRESS = 0.25;
const INTRO_SCROLL_VIEWS = 1.05;
const CENTER_REACHED_TOLERANCE_PX = 2;
const MIN_MOBILE_PARTICLE_DENSITY = 0.2;
const MAX_MOBILE_PARTICLE_COUNT = 4_000;
const MAX_MOBILE_FALLBACK_PARTICLE_COUNT = 1_600;
const MAX_DESKTOP_PARTICLE_COUNT = 50_000;
const PHONE_CLOUD_PARTICLE_CUTOFF = 0.75;
const CENTER_GESTURE_QUIET_MS = 240;
const MORPH_DURATION_MS = 4300;
const LOGO_REVEAL_DURATION_MS = 420;
const LOGO_HOLD_MS = 600;
const FLIGHT_DURATION_MS = 1250;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (start: number, end: number, amount: number) => start + (end - start) * amount;
const ease = (start: number, end: number, value: number) => {
  const amount = clamp((value - start) / (end - start));
  return amount * amount * (3 - 2 * amount);
};

function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

function buildParticles(image: HTMLImageElement, density = 1): Float32Array {
  const mask = document.createElement('canvas');
  mask.width = image.width;
  mask.height = image.height;
  const context = mask.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable for particle mask sampling.');

  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, mask.width, mask.height).data;
  let state = 517913;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const points: number[] = [];
  const grid = 1.15 / Math.sqrt(Math.max(0.01, Math.min(1, density)));
  const rows = Math.ceil(image.height / grid);
  const cols = Math.ceil(image.width / grid);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const px = (col + 0.5 + (random() - 0.5) * 0.82) * grid;
      const py = (row + 0.5 + (random() - 0.5) * 0.82) * grid;
      if (px >= image.width || py >= image.height) continue;

      const index = (Math.floor(py) * image.width + Math.floor(px)) * 4;
      const coverage = pixels[index + 3] / 255;
      if (coverage < 0.2) continue;

      const radius = Math.pow(random(), 1.1) * (1.03 + random() * 0.19);
      const branch = Math.floor(random() * 4) * Math.PI / 2;
      const spread = (random() + random() + random() - 1.5) * (1.45 - 0.57 * radius);
      const angle = branch + radius * 4.5 + spread;
      const cloudX = Math.cos(angle) * radius * 1.13;
      const cloudY = Math.sin(angle) * radius * 0.43 + cloudX * 0.18
        + (random() - 0.5) * 0.17;
      const cloudZ = Math.sin(angle) * radius * 0.74 + (random() - 0.5) * 0.52;
      points.push(
        (px - image.width / 2) * 2 / image.width,
        (image.height / 2 - py) * 2 / image.width,
        pixels[index] / 255,
        pixels[index + 1] / 255,
        pixels[index + 2] / 255,
        coverage,
        cloudX,
        cloudY,
        cloudZ,
        random(),
        random(),
        random(),
      );
    }
  }

  return new Float32Array(points);
}

function capParticleCount(points: Float32Array, maxCount: number): Float32Array {
  const particleCount = points.length / STRIDE;
  if (particleCount <= maxCount) return points;

  const cappedPoints = new Float32Array(maxCount * STRIDE);
  cappedPoints.set(points.subarray(0, maxCount * STRIDE));
  let state = 517913;
  for (let i = maxCount; i < particleCount; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const candidate = Math.floor((state / 4294967296) * (i + 1));
    if (candidate < maxCount) {
      const sourceOffset = i * STRIDE;
      cappedPoints.set(
        points.subarray(sourceOffset, sourceOffset + STRIDE),
        candidate * STRIDE,
      );
    }
  }
  return cappedPoints;
}

const vertexSource = `
  attribute vec2 aLogo;
  attribute vec4 aColor;
  attribute vec3 aCloud;
  attribute vec3 aSeed;

  uniform vec2 uViewport;
  uniform float uScale;
  uniform float uDpr;
  uniform float uProgress;
  uniform float uTime;

  varying mediump vec4 vColor;
  varying mediump float vSize;
  varying mediump float vSettled;

  void main() {
    float seed = aSeed.x;
    float phase = aSeed.y * 6.2831853;
    float releaseAt = 0.035 + (aCloud.x + 1.45) * 0.060 + seed * 0.09;
    float release = smoothstep(releaseAt, releaseAt + 0.28, uProgress);
    float arriveAt = 0.45 + (1.0 - aSeed.z) * 0.14 + aLogo.x * 0.065;
    float arrive = smoothstep(arriveAt, arriveAt + 0.31, uProgress);
    float energy = release * (1.0 - arrive);
    float settled = smoothstep(0.55, 1.0, arrive);

    float turn = 0.15 * sin(uTime * 0.32) + uProgress * 0.15;
    vec3 cloud = aCloud;
    cloud.yz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * cloud.yz;
    cloud.x += (0.025 + seed * 0.040) * sin(phase + uTime * (0.52 + seed * 0.36));
    cloud.y += (0.022 + seed * 0.046) * cos(phase + uTime * 0.65 + aCloud.x * 3.0);

    float fold = aCloud.x * 3.4 + aCloud.z * 3.1 + release * 2.1;
    vec3 drift = vec3(
      0.27 + aCloud.x * 0.17 + cos(fold) * 0.21 + (seed - 0.5) * 0.32,
      sin(fold) * 0.27 + aCloud.y * 0.34 + (aSeed.z - 0.5) * 0.45,
      cos(fold + 0.7) * 0.40 + aCloud.z * 0.41
    );
    float curl = release * (0.76 + (aSeed.z - 0.5) * 0.50);
    vec2 rotated = mat2(cos(curl), sin(curl), -sin(curl), cos(curl)) * cloud.xy;
    vec3 airborne = vec3(rotated, cloud.z) + release * drift;

    vec3 destination = vec3(aLogo, 0.0);
    vec3 control = mix(airborne, destination, 0.56) + vec3(
      aCloud.z * 0.77 - aLogo.y * 0.48,
      -aCloud.x * 0.68 + sin(fold + 0.5) * 0.25,
      0.36 + aCloud.z * 0.44
    );
    vec3 approach = mix(airborne, control, arrive);
    vec3 landing = mix(control, destination, arrive);
    vec3 position = mix(approach, landing, arrive);
    position.xy += energy * 0.030 * vec2(
      sin(phase + uTime * 1.35), cos(phase + uTime * 1.05)
    );

    float perspective = 1.0 / (1.0 - position.z * 0.23);
    vec2 screen = position.xy * perspective * uScale;
    gl_Position = vec4(screen * 2.0 / uViewport, 0.0, 1.0);

    float spark = smoothstep(0.955, 0.999, seed);
    float foreground = smoothstep(0.48, 0.91, position.z);
    float twinkle = 0.83 + 0.17 * sin(uTime * (0.95 + seed * 2.0) + phase);
    float dustSize = (0.82 + seed * 1.43 + spark * (1.6 + foreground * 2.9))
      * 0.78 * uDpr * perspective;
    float mobileLogoBoost = 1.0
      + (1.0 - smoothstep(480.0, 640.0, uViewport.x / uDpr)) * 0.35;
    float logoSize = max(1.1, uScale * 7.5 / 794.0 * mobileLogoBoost);
    float arrivalSpeed = 4.0 * arrive * (1.0 - arrive);
    float sparkScale = 1.0 + spark * (energy * 2.2 + arrivalSpeed * 1.5);
    vSize = mix(dustSize, logoSize, settled);
    gl_PointSize = clamp(vSize * sparkScale, 1.0, 42.0);

    vec3 cobalt = vec3(0.10, 0.41, 0.99);
    vec3 ice = vec3(0.63, 0.87, 1.0);
    float light = smoothstep(-0.61, 0.76, position.z) * 0.70 + aSeed.z * 0.30;
    vec3 dustColor = mix(cobalt, ice, light);
    dustColor = mix(dustColor, vec3(0.86, 0.95, 1.0), spark * 0.78);
    float dustAlpha = (0.31 + light * 0.54 + spark * 0.35) * twinkle * 0.72;
    dustAlpha *= 1.0 - energy * (0.16 + 0.21 * aSeed.y);
    float phoneView = 1.0 - smoothstep(480.0, 640.0, uViewport.x / uDpr);
    float cloudParticleVisibility = mix(
      1.0,
      step(${PHONE_CLOUD_PARTICLE_CUTOFF}, seed),
      phoneView
    );
    dustAlpha *= cloudParticleVisibility;
    float sweep = mix(-1.45, 1.45, smoothstep(0.75, 0.99, uProgress));
    float gleam = (1.0 - smoothstep(0.02, 0.22, abs(aLogo.x + aLogo.y * 0.36 - sweep)))
      * settled * (1.0 - smoothstep(0.94, 1.0, uProgress)) * smoothstep(0.75, 0.81, uProgress);
    vec3 logoColor = mix(aColor.rgb, vec3(0.77, 0.92, 1.0), gleam * 0.52);
    vColor = vec4(mix(dustColor, logoColor, settled),
                  mix(dustAlpha, aColor.a, settled));
    vSettled = settled;
  }
`;

const fragmentSource = `
  precision mediump float;

  varying mediump vec4 vColor;
  varying mediump float vSize;
  varying mediump float vSettled;

  void main() {
    vec2 point = (gl_PointCoord - 0.5) * 2.0;
    float lengthFromCenter = length(point);
    float feather = mix(0.2, 0.76, vSettled);
    float opacity = (1.0 - smoothstep(feather, 1.0, lengthFromCenter)) * vColor.a;
    opacity *= mix(min(1.0, vSize), 1.0, vSettled);
    gl_FragColor = vec4(vColor.rgb * opacity, opacity);
  }
`;

function createWebGLRenderer(canvas: HTMLCanvasElement, points: Float32Array): DrawFrame | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;

  const compile = (type: number, source: string): WebGLShader => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('WebGL could not create a particle shader.');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || 'WebGL particle shader compilation failed.');
    }
    return shader;
  };

  const program = gl.createProgram();
  if (!program) throw new Error('WebGL could not create the particle program.');
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'WebGL particle program linking failed.');
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  if (!buffer) throw new Error('WebGL could not create the particle buffer.');
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);

  for (const [name, size, offset] of [
    ['aLogo', 2, 0],
    ['aColor', 4, 2],
    ['aCloud', 3, 6],
    ['aSeed', 3, 9],
  ] as const) {
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
  }

  const viewport = gl.getUniformLocation(program, 'uViewport');
  const scale = gl.getUniformLocation(program, 'uScale');
  const pixelRatio = gl.getUniformLocation(program, 'uDpr');
  const progress = gl.getUniformLocation(program, 'uProgress');
  const time = gl.getUniformLocation(program, 'uTime');
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  return (value, clock, dpr, markScale) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(viewport, canvas.width, canvas.height);
    gl.uniform1f(scale, markScale);
    gl.uniform1f(pixelRatio, dpr);
    gl.uniform1f(progress, value);
    gl.uniform1f(time, clock);
    gl.drawArrays(gl.POINTS, 0, points.length / STRIDE);
  };
}

function createCanvasRenderer(
  canvas: HTMLCanvasElement,
  points: Float32Array,
  mobile = false,
): DrawFrame {
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('Canvas 2D particle rendering is unavailable.');

  const particles: CanvasParticle[] = [];
  const sampleThreshold = 0.5;
  for (let i = 0; i < points.length; i += STRIDE) {
    if (points[i + 11] >= sampleThreshold) continue;
    particles.push({
      u: points[i],
      v: points[i + 1],
      color: `rgb(${Array.from(points.subarray(i + 2, i + 5),
        (channel) => Math.round(channel * 255)).join(',')})`,
      x: points[i + 6],
      y: points[i + 7],
      z: points[i + 8],
      seed: points[i + 9],
      phase: points[i + 10] * Math.PI * 2,
    });
  }

  return (progress, time, dpr, scale) => {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const particle of particles) {
      const releaseAt = 0.035 + (particle.x + 1.45) * 0.06 + particle.seed * 0.09;
      const release = ease(releaseAt, releaseAt + 0.28, progress);
      const arriveAt = 0.45 + (1 - particle.seed) * 0.14 + particle.u * 0.065;
      const arrive = ease(arriveAt, arriveAt + 0.31, progress);
      const settled = ease(0.55, 1, arrive);
      const wave = particle.x * 3.4 + particle.z * 3.1 + release * 2.1;
      const curl = release * (0.51 + particle.seed * 0.5);
      const bend = 2 * arrive * (1 - arrive);
      const depth = 1 / (1 - (particle.z * (1 - arrive) + bend * 0.36) * 0.23);
      const airX = particle.x * Math.cos(curl) - particle.y * Math.sin(curl)
        + 0.04 * Math.sin(particle.phase + time * 0.7)
        + release * (0.28 + Math.cos(wave) * 0.3);
      const airY = particle.x * Math.sin(curl) + particle.y * Math.cos(curl)
        + 0.04 * Math.cos(particle.phase + time * 0.8)
        + release * Math.sin(wave) * 0.4;
      const x = (mix(airX, particle.u, arrive) + bend * particle.z * 0.77) * depth;
      const y = (mix(airY, particle.v, arrive) - bend * particle.x * 0.68) * depth;
      const size = dpr * (particle.seed > 0.955 ? 2.5 : 1.15) * 0.78 * depth
        * (1 + 3.2 * settled)
        * (mobile ? 1 + 0.35 * arrive : 1);
      context.fillStyle = arrive > 0.62 ? particle.color : (particle.z > 0.12 ? '#72bbff' : '#2866d9');
      const cloudVisibility = !mobile || particle.seed >= PHONE_CLOUD_PARTICLE_CUTOFF
        ? 1
        : settled;
      context.globalAlpha = (0.22 + particle.seed * 0.58) * 0.72 * cloudVisibility;
      context.beginPath();
      context.arc(cx + x * scale, cy - y * scale, size / 2, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  };
}

export const ParticleSequence: React.FC<ParticleSequenceProps> = ({ children, onDocked }) => {
  const sceneRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cloudLayerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const logoFlightRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<Phase>('intro');
  const progressRef = useRef(FIRST_VISIBLE_PROGRESS);
  const reducedMotionRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const centerReachedRef = useRef(false);
  const centerReadyRef = useRef(false);
  const centerTimerRef = useRef<number | null>(null);
  const centerScrollFrameRef = useRef<number | null>(null);
  const autoCenteringRef = useRef(false);
  const startWhenCenteredRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const touchGestureCanStartSequenceRef = useRef(false);
  const onDockedRef = useRef(onDocked);
  const flightStartRef = useRef({ x: 0, y: 0, width: 0 });
  const [phase, setPhaseState] = useState<Phase>('intro');
  const [showScrollHint, setShowScrollHint] = useState(false);

  onDockedRef.current = onDocked;

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    const cloudLayer = cloudLayerRef.current;
    const webglCanvas = webglCanvasRef.current;
    const fallbackCanvas = fallbackCanvasRef.current;
    const logoFlight = logoFlightRef.current;
    if (!scene || !stage || !cloudLayer || !webglCanvas || !fallbackCanvas || !logoFlight) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionPreference.matches;
    let active = true;
    let dpr = 1;
    let markScale = 1;
    let clock = 0;
    let previousTime = 0;
    let lastRenderTime = 0;
    let frame = 0;
    let stageVisible = true;
    let rendererReady = false;
    let draw: DrawFrame | null = null;
    let renderer: 'webgl' | 'canvas2d' = 'webgl';
    let morphStartedAt = 0;
    let holdStartedAt = 0;
    let flightStartedAt = 0;
    let flightTargetElement: HTMLImageElement | null = null;

    const setPhase = (next: Phase) => {
      phaseRef.current = next;
      setPhaseState(next);
    };

    const scheduleCenterReady = () => {
      centerReadyRef.current = false;
      if (centerTimerRef.current !== null) window.clearTimeout(centerTimerRef.current);
      centerTimerRef.current = window.setTimeout(() => {
        centerTimerRef.current = null;
        if (!centerReachedRef.current || phaseRef.current === 'docked') return;
        centerReadyRef.current = true;
        if (phaseRef.current === 'centering') setPhase('centered');
        setShowScrollHint(true);
      }, CENTER_GESTURE_QUIET_MS);
    };

    const updateTravel = () => {
      if (phaseRef.current === 'morphing' || phaseRef.current === 'holding'
        || phaseRef.current === 'flight' || phaseRef.current === 'docked') return;

      const bounds = scene.getBoundingClientRect();
      const travelDistance = Math.max(1, window.innerHeight * INTRO_SCROLL_VIEWS);
      const travel = clamp(-bounds.top / travelDistance);
      if (reducedMotionRef.current) {
        cloudLayer.style.opacity = '0';
        cloudLayer.style.transform = 'translate3d(0, 0, 0)';
      } else {
        cloudLayer.style.opacity = '1';
        cloudLayer.style.transform = `translate3d(0, ${(1 - travel) * 14}vh, 0)`;
      }

      if (travel > 0.01 && phaseRef.current === 'intro') setPhase('centering');
      if (travel <= 0.01 && phaseRef.current === 'centering') setPhase('intro');
      if (travel >= 1 - CENTER_REACHED_TOLERANCE_PX / travelDistance) {
        const justReachedCenter = !centerReachedRef.current;
        centerReachedRef.current = true;
        if (justReachedCenter) scheduleCenterReady();
      } else {
        centerReachedRef.current = false;
        centerReadyRef.current = false;
        setShowScrollHint(false);
        if (centerTimerRef.current !== null) {
          window.clearTimeout(centerTimerRef.current);
          centerTimerRef.current = null;
        }
        if (phaseRef.current === 'centered') setPhase('centering');
      }
    };

    const getDockedHeight = () => {
      const hero = scene.querySelector<HTMLElement>('.particle-hero-inner');
      const compactTouchLayout = window.matchMedia(
        '(max-width: 640px), (max-width: 1024px) and (any-pointer: coarse)',
      ).matches;
      if (compactTouchLayout && hero?.lastElementChild) {
        const contentBottom = hero.lastElementChild.getBoundingClientRect().bottom;
        const heroTop = hero.getBoundingClientRect().top;
        const heroStyle = window.getComputedStyle(hero);
        const bottomSpacing = parseFloat(heroStyle.paddingBottom)
          + parseFloat(heroStyle.borderBottomWidth);
        return Math.ceil(contentBottom - heroTop + bottomSpacing);
      }
      if (window.matchMedia('(max-width: 1024px)').matches && hero) {
        return Math.ceil(hero.getBoundingClientRect().height);
      }
      return window.innerHeight;
    };

    const dock = (scrollToRelease = true) => {
      if (phaseRef.current === 'docked') return;
      autoCenteringRef.current = false;
      centerReachedRef.current = false;
      centerReadyRef.current = false;
      if (centerTimerRef.current !== null) {
        window.clearTimeout(centerTimerRef.current);
        centerTimerRef.current = null;
      }
      if (centerScrollFrameRef.current !== null) {
        window.cancelAnimationFrame(centerScrollFrameRef.current);
        centerScrollFrameRef.current = null;
      }
      const releaseHeight = getDockedHeight();
      scene.style.height = `${releaseHeight}px`;
      if (logoFlight) logoFlight.dataset.flying = 'false';
      setPhase('docked');
      onDockedRef.current();
      if (scrollToRelease) {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, releaseHeight);
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
      }
    };

    const handleMotionPreferenceChange = () => {
      reducedMotionRef.current = motionPreference.matches;
      if (!reducedMotionRef.current || phaseRef.current === 'docked') return;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      cloudLayer.style.opacity = '0';
      webglCanvas.style.display = 'none';
      fallbackCanvas.style.display = 'none';
      logoFlight.style.opacity = '0';
      dock(false);
    };

    const startSequence = () => {
      if (!centerReachedRef.current
        || (phaseRef.current !== 'centered' && phaseRef.current !== 'centering')) return;
      startWhenCenteredRef.current = false;
      centerReadyRef.current = false;
      centerReachedRef.current = false;
      if (centerTimerRef.current !== null) {
        window.clearTimeout(centerTimerRef.current);
        centerTimerRef.current = null;
      }
      if (reducedMotionRef.current) {
        dock();
        return;
      }
      morphStartedAt = performance.now();
      progressRef.current = FIRST_VISIBLE_PROGRESS;
      setPhase('morphing');
    };

    const isPlaying = () => phaseRef.current === 'morphing'
      || phaseRef.current === 'holding'
      || phaseRef.current === 'flight';

    const beginCentering = () => {
      if (autoCenteringRef.current || centerReachedRef.current || isPlaying()) return;

      const bounds = scene.getBoundingClientRect();
      const target = Math.max(
        0,
        window.scrollY + bounds.top + window.innerHeight * INTRO_SCROLL_VIEWS,
      );
      autoCenteringRef.current = true;
      centerReadyRef.current = false;
      setPhase('centering');
      window.scrollTo({
        top: target,
        behavior: reducedMotionRef.current ? 'instant' : 'smooth',
      });

      const waitForCenter = () => {
        if (!autoCenteringRef.current) return;
        if (Math.abs(window.scrollY - target) <= CENTER_REACHED_TOLERANCE_PX) {
          autoCenteringRef.current = false;
          centerScrollFrameRef.current = null;
          updateTravel();
          if (startWhenCenteredRef.current) startSequence();
          return;
        }
        centerScrollFrameRef.current = window.requestAnimationFrame(waitForCenter);
      };
      centerScrollFrameRef.current = window.requestAnimationFrame(waitForCenter);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) setShowScrollHint(false);
      if (phaseRef.current === 'docked') return;
      if (isPlaying() || autoCenteringRef.current) {
        event.preventDefault();
        return;
      }
      if (event.deltaY <= 0) return;
      if (!centerReachedRef.current) {
        event.preventDefault();
        beginCentering();
        return;
      }
      event.preventDefault();
      if (centerReadyRef.current) startSequence();
      else scheduleCenterReady();
    };

    const isDownKey = (event: KeyboardEvent) => event.key === 'ArrowDown'
      || event.key === 'PageDown'
      || event.key === ' '
      || event.key === 'End';

    const isScrollKey = (event: KeyboardEvent) => isDownKey(event)
      || event.key === 'ArrowUp'
      || event.key === 'PageUp'
      || event.key === 'Home';

    const handleKeyDown = (event: KeyboardEvent) => {
      const isDownwardGesture = isDownKey(event);
      if (isDownwardGesture) setShowScrollHint(false);
      if (phaseRef.current === 'docked') return;
      if ((isPlaying() || autoCenteringRef.current) && isScrollKey(event)) {
        event.preventDefault();
        return;
      }
      if (!isDownwardGesture) return;
      if (!centerReachedRef.current) {
        event.preventDefault();
        beginCentering();
        return;
      }
      event.preventDefault();
      if (centerReadyRef.current) startSequence();
      else scheduleCenterReady();
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchGestureCanStartSequenceRef.current =
        centerReachedRef.current && centerReadyRef.current;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (phaseRef.current === 'docked') return;
      if (isPlaying() || autoCenteringRef.current) {
        event.preventDefault();
        return;
      }
      const startY = touchStartYRef.current;
      const currentY = event.touches[0]?.clientY;
      if (startY === null || currentY === undefined || startY - currentY < 12) return;

      event.preventDefault();
      if (!centerReachedRef.current) {
        setShowScrollHint(false);
        touchGestureCanStartSequenceRef.current = false;
        beginCentering();
      } else if (centerReadyRef.current && touchGestureCanStartSequenceRef.current) {
        setShowScrollHint(false);
        touchGestureCanStartSequenceRef.current = false;
        startSequence();
      } else if (!centerReadyRef.current) {
        scheduleCenterReady();
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
      touchGestureCanStartSequenceRef.current = false;
      if (centerReachedRef.current && !centerReadyRef.current) scheduleCenterReady();
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (phaseRef.current === 'docked') return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (anchor?.hasAttribute('data-particle-discover')) {
        if (!draw) return;
        event.preventDefault();
        if (isPlaying()) return;
        startWhenCenteredRef.current = true;
        if (centerReachedRef.current) startSequence();
        else beginCentering();
        return;
      }
      if (anchor && (isPlaying() || anchor.hash !== '#home')) event.preventDefault();
    };

    const handleScroll = () => updateTravel();

    const resize = () => {
      if (phaseRef.current === 'docked') {
        scene.style.height = `${getDockedHeight()}px`;
      }

      const width = Math.max(1, stage.clientWidth || window.innerWidth);
      const height = Math.max(1, stage.clientHeight || window.innerHeight);
      const devicePixelRatio = window.devicePixelRatio || 1;
      const touchOptimized = width <= 640
        || (width <= 1024 && window.matchMedia('(any-pointer: coarse)').matches);
      dpr = touchOptimized
        ? 1
        : Math.min(devicePixelRatio, 2);
      const canvasWidth = Math.max(1, Math.round(width * dpr));
      const canvasHeight = Math.max(1, Math.round(height * dpr));
      for (const canvas of [webglCanvas, fallbackCanvas]) {
        if (canvas.width !== canvasWidth) canvas.width = canvasWidth;
        if (canvas.height !== canvasHeight) canvas.height = canvasHeight;
      }
      markScale = Math.min(width * 0.42, height * 0.65, 510) * dpr;
      if (phaseRef.current !== 'flight') {
        logoFlight.style.width = `${2 * markScale / dpr}px`;
      }
      updateTravel();
    };

    const startFlight = (now: number) => {
      const logoBounds = logoFlight.getBoundingClientRect();
      const headerLogo = document.querySelector<HTMLImageElement>('[data-brand-logo]');
      if (!headerLogo) {
        console.error('Beyond Bits logo flight could not find the header logo slot.');
        return;
      }
      const stageBounds = stage.getBoundingClientRect();
      flightTargetElement = headerLogo;
      flightStartRef.current = {
        x: logoBounds.left - stageBounds.left,
        y: logoBounds.top - stageBounds.top,
        width: logoBounds.width,
      };
      logoFlight.style.position = 'absolute';
      logoFlight.style.left = '0';
      logoFlight.style.top = '0';
      logoFlight.style.transformOrigin = 'top left';
      logoFlight.style.transform = `translate3d(${flightStartRef.current.x}px, ${flightStartRef.current.y}px, 0)`;
      logoFlight.style.opacity = '1';
      logoFlight.dataset.flying = 'true';
      flightStartedAt = now;
      setPhase('flight');
    };

    const render = (now: number) => {
      if (!active || phaseRef.current === 'docked') return;
      frame = 0;
      if (document.hidden || !stageVisible) return;
      const mobileFrameInterval = stage.clientWidth <= 640 ? 1000 / 30 : 0;
      if (mobileFrameInterval > 0 && lastRenderTime && now - lastRenderTime < mobileFrameInterval) {
        frame = window.requestAnimationFrame(render);
        return;
      }
      lastRenderTime = now;
      const dt = previousTime ? Math.min(0.05, (now - previousTime) / 1000) : 1 / 60;
      previousTime = now;
      clock += dt;

      if (phaseRef.current === 'morphing') {
        const amount = clamp((now - morphStartedAt) / MORPH_DURATION_MS);
        const easedAmount = amount * amount * (3 - 2 * amount);
        progressRef.current = mix(FIRST_VISIBLE_PROGRESS, 1, easedAmount);
        if (amount >= 1) {
          progressRef.current = 1;
          holdStartedAt = now;
          setPhase('holding');
        }
      }

      if (phaseRef.current !== 'flight') {
        draw?.(progressRef.current, clock, dpr, markScale);
      }
      const handingOffLogo = phaseRef.current === 'holding' || phaseRef.current === 'flight';
      const settledReveal = ease(0.82, 0.94, progressRef.current);
      const reveal = reducedMotionRef.current
        ? 1
        : Math.max(
          settledReveal,
          handingOffLogo ? ease(0, 1, (now - holdStartedAt) / LOGO_REVEAL_DURATION_MS) : 0,
        );
      if (renderer === 'webgl') {
        webglCanvas.style.opacity = String(1 - reveal);
        logoFlight.style.opacity = String(reveal);
      } else {
        fallbackCanvas.style.opacity = String(1 - reveal);
        logoFlight.style.opacity = String(reveal);
      }
      if (phaseRef.current === 'flight') {
        const amount = clamp((now - flightStartedAt) / FLIGHT_DURATION_MS);
        const eased = amount < 0.5
          ? 4 * amount * amount * amount
          : 1 - Math.pow(-2 * amount + 2, 3) / 2;
        const start = flightStartRef.current;
        if (!flightTargetElement) {
          console.error('Beyond Bits logo flight lost its header logo target.');
          dock();
          return;
        }
        const stageBounds = stage.getBoundingClientRect();
        const targetBounds = flightTargetElement.getBoundingClientRect();
        const target = {
          x: targetBounds.left - stageBounds.left,
          y: targetBounds.top - stageBounds.top,
          width: targetBounds.width,
        };
        const startX = start.x;
        const startY = start.y;
        const endX = target.x;
        const endY = target.y;
        const control1X = startX + (endX - startX) * 0.22;
        const control1Y = startY - window.innerHeight * 0.1;
        const control2X = startX + (endX - startX) * 0.8;
        const control2Y = endY + window.innerHeight * 0.05;
        const inverse = 1 - eased;
        const x = inverse ** 3 * startX
          + 3 * inverse ** 2 * eased * control1X
          + 3 * inverse * eased ** 2 * control2X
          + eased ** 3 * endX;
        const y = inverse ** 3 * startY
          + 3 * inverse ** 2 * eased * control1Y
          + 3 * inverse * eased ** 2 * control2Y
          + eased ** 3 * endY;
        const scale = mix(1, target.width / Math.max(start.width, 1), eased);
        logoFlight.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        logoFlight.style.setProperty('--flight-progress', String(amount));

        if (amount >= 1) {
          dock();
          return;
        }
      } else if (phaseRef.current === 'holding'
        && now - holdStartedAt >= LOGO_REVEAL_DURATION_MS + LOGO_HOLD_MS) {
        startFlight(now);
      }

      frame = window.requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      previousTime = 0;
      lastRenderTime = 0;
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (stageVisible && rendererReady && phaseRef.current !== 'docked' && !frame) {
        frame = window.requestAnimationFrame(render);
      }
    };
    const visibilityObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        stageVisible = entry.isIntersecting;
        if (!stageVisible) {
          if (frame) window.cancelAnimationFrame(frame);
          frame = 0;
          previousTime = 0;
          lastRenderTime = 0;
        } else if (!document.hidden && rendererReady && phaseRef.current !== 'docked' && !frame) {
          frame = window.requestAnimationFrame(render);
        }
      });
    visibilityObserver?.observe(stage);

    const init = async () => {
      if (reducedMotionRef.current) {
        cloudLayer.style.opacity = '0';
        webglCanvas.style.display = 'none';
        fallbackCanvas.style.display = 'none';
        dock(false);
        return;
      }
      const settledImage = await loadImage('/bnb-particle-logo.png');
      if (!active || reducedMotionRef.current || phaseRef.current === 'docked') return;

      const viewportArea = stage.clientWidth * stage.clientHeight;
      const touchOptimized = stage.clientWidth <= 640
        || (stage.clientWidth <= 1024 && window.matchMedia('(any-pointer: coarse)').matches);
      const density = touchOptimized
        ? Math.max(
          MIN_MOBILE_PARTICLE_DENSITY,
          Math.min(1, viewportArea / (1280 * 900)),
        )
        : 1;
      const mobile = touchOptimized;
      const points = buildParticles(settledImage, density);
      const displayPoints = capParticleCount(
        points,
        touchOptimized ? MAX_MOBILE_PARTICLE_COUNT : MAX_DESKTOP_PARTICLE_COUNT,
      );
      const fallbackPoints = touchOptimized
        ? capParticleCount(displayPoints, MAX_MOBILE_FALLBACK_PARTICLE_COUNT)
        : displayPoints;
      scene.dataset.particleCount = String(displayPoints.length / STRIDE);
      try {
        draw = createWebGLRenderer(webglCanvas, displayPoints);
      } catch (error) {
        console.warn('WebGL particle initialization failed; using Canvas 2D.', error);
      }

      if (draw) {
        renderer = 'webgl';
        webglCanvas.style.display = 'block';
        fallbackCanvas.style.display = 'none';
        webglCanvas.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
          console.error('WebGL particle context was lost; switching to Canvas 2D.');
          try {
            renderer = 'canvas2d';
          draw = createCanvasRenderer(fallbackCanvas, fallbackPoints, mobile);
            webglCanvas.style.display = 'none';
            fallbackCanvas.style.display = 'block';
            resize();
          } catch (error) {
            console.error('Canvas 2D particle fallback could not start.', error);
          }
        }, { once: true });
      } else {
        renderer = 'canvas2d';
        draw = createCanvasRenderer(fallbackCanvas, fallbackPoints, mobile);
        webglCanvas.style.display = 'none';
        fallbackCanvas.style.display = 'block';
      }

      scene.dataset.renderer = renderer;
      resize();
      if (reducedMotionRef.current) {
        cloudLayer.style.opacity = '0';
        logoFlight.style.opacity = '1';
        webglCanvas.style.display = 'none';
        fallbackCanvas.style.display = 'none';
      }
      rendererReady = true;
      if (stageVisible && !document.hidden) frame = window.requestAnimationFrame(render);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    const stageResizeObserver = new ResizeObserver(resize);
    stageResizeObserver.observe(stage);
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true, capture: true });
    window.addEventListener('click', handleAnchorClick, true);
    resize();
    void init().catch((error: unknown) => {
      console.error('Beyond Bits particle sequence could not start.', error);
    });

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      visibilityObserver?.disconnect();
      stageResizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      if (centerScrollFrameRef.current !== null) {
        window.cancelAnimationFrame(centerScrollFrameRef.current);
      }
      if (centerTimerRef.current !== null) window.clearTimeout(centerTimerRef.current);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('wheel', handleWheel, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('touchstart', handleTouchStart, true);
      window.removeEventListener('touchmove', handleTouchMove, true);
      window.removeEventListener('touchend', handleTouchEnd, true);
      window.removeEventListener('click', handleAnchorClick, true);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sceneRef}
      className="particle-intro"
      data-phase={phase}
      aria-label="Beyond Bits introduction"
    >
      <div className="particle-stage" ref={stageRef} aria-hidden="true">
        <div className="particle-cloud-layer" ref={cloudLayerRef}>
          <canvas
            ref={webglCanvasRef}
            className="particle-canvas"
            role="img"
            aria-label="Blue particles assemble into the Beyond Bits logo."
          />
          <canvas ref={fallbackCanvasRef} className="particle-canvas" aria-hidden="true" />
        </div>
        <div className="particle-logo-flight" ref={logoFlightRef} aria-hidden="true">
          <img src="/bnb-particle-logo.png" alt="" draggable="false" />
          <span className="particle-flight-trail" />
        </div>
      </div>
      <div className="particle-hero-content">{children}</div>
      <div
        className={`particle-scroll-hint${showScrollHint ? ' is-visible' : ''}`}
        aria-hidden={!showScrollHint}
      >
        <span>Scroll down to continue</span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 2.5v10m-4-4 4 4 4-4" />
        </svg>
      </div>
    </section>
  );
};
