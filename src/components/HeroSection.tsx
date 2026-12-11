import { useCallback, useEffect, useRef, useState } from "react";
import "./codeit-hero.css";
import { buildWhatsAppUrl } from "../config/site";

const WIND_VIDEO_URL = "/videos/grass-hills.mp4";
const HILLS_STILL_URL = "/images/grass-hills-still.jpg";

type StepId = "discovery" | "qa" | "development";

interface StepCoords {
  discovery: { x: number; y: number };
  qa: { x: number; y: number };
  development: { x: number; y: number };
}

const INITIAL_STEPS: StepCoords = {
  discovery: { x: 6, y: 34 },
  qa: { x: 39, y: 12 },
  development: { x: 39, y: 54 },
};

type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (
    callback: (now: number, metadata: { mediaTime: number }) => void
  ) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const stepDiscoveryRef = useRef<HTMLDivElement>(null);
  const stepQaRef = useRef<HTMLDivElement>(null);
  const stepDevRef = useRef<HTMLDivElement>(null);

  const [webglFailed, setWebglFailed] = useState(false);
  const [steps, setSteps] = useState<StepCoords>(INITIAL_STEPS);
  const [zoom, setZoom] = useState(80);
  const [draggingId, setDraggingId] = useState<StepId | null>(null);
  const [hintHidden, setHintHidden] = useState(false);
  const [saveState, setSaveState] = useState<"saved" | "saving">("saved");
  const [isLive, setIsLive] = useState(false);
  const [connectors, setConnectors] = useState<{ qa: string; dev: string }>({
    qa: "",
    dev: "",
  });

  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const saveTimerRef = useRef<number | null>(null);
  const dragInfoRef = useRef<{
    id: StepId;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const whatsappUrl = buildWhatsAppUrl(
    "Halo CodeIt! Saya mau konsultasi pembuatan website atau sistem untuk bisnis saya."
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const recomputeConnectors = useCallback(() => {
    const plane = planeRef.current;
    const disc = stepDiscoveryRef.current;
    const qa = stepQaRef.current;
    const dev = stepDevRef.current;
    if (!plane || !disc || !qa || !dev) return;

    const scale = zoomRef.current / 80;
    const pRect = plane.getBoundingClientRect();
    if (pRect.width <= 0 || scale <= 0) return;

    const toLocal = (rect: DOMRect) => ({
      left: (rect.left - pRect.left) / scale,
      right: (rect.right - pRect.left) / scale,
      midY: (rect.top + rect.height / 2 - pRect.top) / scale,
    });

    const dBox = toLocal(disc.getBoundingClientRect());
    const qBox = toLocal(qa.getBoundingClientRect());
    const vBox = toLocal(dev.getBoundingClientRect());

    const buildSCurve = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = Math.max(Math.abs(x2 - x1) * 0.55, 28);
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    };

    setConnectors({
      qa: buildSCurve(dBox.right, dBox.midY, qBox.left, qBox.midY),
      dev: buildSCurve(dBox.right, dBox.midY, vBox.left, vBox.midY),
    });
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(recomputeConnectors);
    const plane = planeRef.current;
    let observer: ResizeObserver | null = null;
    if (plane && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => recomputeConnectors());
      observer.observe(plane);
    }
    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [steps, zoom, recomputeConnectors]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  // Scoped WebGL Grass Hills Shader + Dashboard 3D Tilt Loop
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointerTarget = { x: 0.5, y: 0.5 };
    const pointerSmooth = { x: 0.5, y: 0.5 };
    const tiltCurrent = { rx: 0, ry: 0, ly: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTarget.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointerTarget.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0.5;
      pointerTarget.y = 0.5;
    };

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", handlePointerLeave);

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });

    if (!gl) {
      setWebglFailed(true);
    }

    const TEX_W = 1280;
    const TEX_H = 720;
    if (canvas.width !== TEX_W || canvas.height !== TEX_H) {
      canvas.width = TEX_W;
      canvas.height = TEX_H;
    }

    let program: WebGLProgram | null = null;
    let positionBuffer: WebGLBuffer | null = null;
    let stillTexture: WebGLTexture | null = null;
    const cachedFrames: WebGLTexture[] = [];
    let uTexALoc: WebGLUniformLocation | null = null;
    let uTexBLoc: WebGLUniformLocation | null = null;
    let uMixLoc: WebGLUniformLocation | null = null;
    let isDisposed = false;

    const createTextureFromSource = (
      source: HTMLImageElement | HTMLCanvasElement
    ): WebGLTexture | null => {
      if (!gl || isDisposed) return null;
      const tex = gl.createTexture();
      if (!tex) return null;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      } catch {
        gl.deleteTexture(tex);
        return null;
      }
      return tex;
    };

    if (gl) {
      const vsSource = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
          vUv = aPos * 0.5 + 0.5;
          vUv.y = 1.0 - vUv.y;
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;
      const fsSource = `
        precision mediump float;
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uMix;
        varying vec2 vUv;
        float keyAlpha(sampler2D tex, vec2 uv) {
          vec4 c = texture2D(tex, uv);
          float m = max(c.r, c.g);
          float d = c.b - m;
          return 1.0 - smoothstep(0.05, 0.26, d);
        }
        vec4 sampleGrass(sampler2D tex, vec2 uv) {
          vec4 c = texture2D(tex, uv);
          float m = max(c.r, c.g);
          float d = c.b - m;
          float alpha = 1.0 - smoothstep(0.05, 0.26, d);
          vec3 rgb = vec3(c.r, c.g, min(c.b, m + 0.02));
          if (alpha > 0.01) {
            float sky1 = 1.0 - keyAlpha(tex, uv - vec2(0.0, 0.008));
            float sky2 = 1.0 - keyAlpha(tex, uv - vec2(0.0, 0.018));
            float sky3 = 1.0 - keyAlpha(tex, uv - vec2(0.0, 0.030));
            float skyL = 1.0 - keyAlpha(tex, uv + vec2(-0.005, -0.014));
            float skyR = 1.0 - keyAlpha(tex, uv + vec2(0.005, -0.014));
            float ridge = clamp(
              sky1 * 0.45 + sky2 * 0.25 + sky3 * 0.12 + (skyL + skyR) * 0.09,
              0.0,
              1.0
            );
            float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
            float tipMask = ridge * smoothstep(0.14, 0.52, luma);
            vec3 pinkTip = vec3(0.99, 0.48, 0.82);
            rgb = mix(rgb, pinkTip, clamp(tipMask * 0.64, 0.0, 0.64));
          }
          return vec4(rgb * alpha, alpha);
        }
        void main() {
          vec4 a = sampleGrass(uTexA, vUv);
          vec4 b = sampleGrass(uTexB, vUv);
          gl_FragColor = mix(a, b, uMix);
        }
      `;

      const compileShader = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, vsSource);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            program = null;
          }
        }
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }

      if (program) {
        gl.useProgram(program);
        positionBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );
        const aPosLoc = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(aPosLoc);
        gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

        uTexALoc = gl.getUniformLocation(program, "uTexA");
        uTexBLoc = gl.getUniformLocation(program, "uTexB");
        uMixLoc = gl.getUniformLocation(program, "uMix");
      } else {
        setWebglFailed(true);
      }
    }

    const drawShaderFrame = (texA: WebGLTexture, texB: WebGLTexture, mixAmt: number) => {
      if (!gl || !program) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA);
      gl.uniform1i(uTexALoc, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texB);
      gl.uniform1i(uTexBLoc, 1);

      gl.uniform1f(uMixLoc, mixAmt);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const stillImg = new Image();
    stillImg.crossOrigin = "anonymous";
    stillImg.onload = () => {
      if (isDisposed) return;
      stillTexture = createTextureFromSource(stillImg);
      if (stillTexture && cachedFrames.length === 0) {
        drawShaderFrame(stillTexture, stillTexture, 0);
      }
    };
    stillImg.src = HILLS_STILL_URL;

    let videoEl: VideoWithFrameCallback | null = null;
    let videoCallbackHandle: number | null = null;
    let videoFallbackRaf: number | null = null;
    let captureCanvas: HTMLCanvasElement | null = null;
    let captureCtx: CanvasRenderingContext2D | null = null;

    if (gl && program && !reduceMotion) {
      captureCanvas = document.createElement("canvas");
      captureCanvas.width = TEX_W;
      captureCanvas.height = TEX_H;
      captureCtx = captureCanvas.getContext("2d");

      const vid = document.createElement("video") as VideoWithFrameCallback;
      vid.crossOrigin = "anonymous";
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "auto";
      vid.src = WIND_VIDEO_URL;
      videoEl = vid;

      let lastCaptureTime = -1;
      let finishedCaching = false;

      const captureCurrentFrame = (mediaTime: number) => {
        if (isDisposed || finishedCaching || !captureCtx || !captureCanvas) return;
        if (cachedFrames.length >= 52) return;
        if (lastCaptureTime < 0 || mediaTime - lastCaptureTime >= 0.18) {
          lastCaptureTime = mediaTime;
          try {
            captureCtx.drawImage(vid, 0, 0, TEX_W, TEX_H);
            const tex = createTextureFromSource(captureCanvas);
            if (tex) {
              cachedFrames.push(tex);
            }
          } catch {
            // Ignore transient frame copy errors before decode stabilizes
          }
        }
      };

      const stepCapture = () => {
        if (isDisposed || finishedCaching) return;
        if (vid.ended || cachedFrames.length >= 52) {
          finishedCaching = true;
          vid.pause();
          return;
        }
        if (vid.readyState >= 2) {
          captureCurrentFrame(vid.currentTime);
        }
        if (typeof vid.requestVideoFrameCallback === "function") {
          videoCallbackHandle = vid.requestVideoFrameCallback((_now, meta) => {
            captureCurrentFrame(meta.mediaTime);
            stepCapture();
          });
        } else {
          videoFallbackRaf = window.requestAnimationFrame(stepCapture);
        }
      };

      vid.addEventListener("canplay", () => {
        if (isDisposed || finishedCaching) return;
        const playPromise = vid.play();
        if (playPromise) {
          playPromise.catch(() => {
            // Browser blocked autoplay; keep still texture smoothly
          });
        }
        stepCapture();
      });

      vid.addEventListener("ended", () => {
        finishedCaching = true;
        vid.pause();
      });
    }

    let mainRaf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (isDisposed) return;

      if (!reduceMotion) {
        pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.08;
        pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.08;

        const nx = (pointerSmooth.x - 0.5) * 2;
        const ny = (pointerSmooth.y - 0.5) * 2;

        // Dashboard 3D tilt (eased at 8% per frame)
        const targetRy = nx * 4.5;
        const targetRx = -ny * 4.0;
        const targetLift = Math.min(0, ny) * 0.9;
        tiltCurrent.ry += (targetRy - tiltCurrent.ry) * 0.08;
        tiltCurrent.rx += (targetRx - tiltCurrent.rx) * 0.08;
        tiltCurrent.ly += (targetLift - tiltCurrent.ly) * 0.08;

        if (dashRef.current) {
          dashRef.current.style.transform = `translateY(calc(${tiltCurrent.ly.toFixed(3)} * var(--u))) rotateX(${tiltCurrent.rx.toFixed(2)}deg) rotateY(${tiltCurrent.ry.toFixed(2)}deg)`;
        }

        // Grass canvas parallax (shifts up to 1.2u X, 0.5u Y against cursor)
        const px = -nx * 1.2;
        const py = -ny * 0.5;
        canvas.style.transform = `translate3d(calc(${px.toFixed(3)} * var(--u)), calc(${py.toFixed(3)} * var(--u)), 0)`;

        // Render WebGL grass wind frame with two-sine idle sway
        if (gl && program) {
          if (cachedFrames.length >= 2) {
            const t = (now - startTime) * 0.001;
            const idleSway =
              0.055 * Math.sin(t * 0.72) + 0.035 * Math.sin(t * 1.19 + 1.3);
            const pos = Math.min(1, Math.max(0, pointerSmooth.x + idleSway));
            const scaled = pos * (cachedFrames.length - 1);
            const idxA = Math.floor(scaled);
            const idxB = Math.min(cachedFrames.length - 1, idxA + 1);
            const mixAmt = scaled - idxA;
            drawShaderFrame(cachedFrames[idxA], cachedFrames[idxB], mixAmt);
          } else if (stillTexture) {
            drawShaderFrame(stillTexture, stillTexture, 0);
          }
        }
      } else if (gl && program && stillTexture) {
        drawShaderFrame(stillTexture, stillTexture, 0);
      }

      if (!reduceMotion) {
        mainRaf = window.requestAnimationFrame(tick);
      }
    };

    mainRaf = window.requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(mainRaf);
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);

      if (videoFallbackRaf !== null) {
        window.cancelAnimationFrame(videoFallbackRaf);
      }
      if (videoEl) {
        if (
          videoCallbackHandle !== null &&
          typeof videoEl.cancelVideoFrameCallback === "function"
        ) {
          videoEl.cancelVideoFrameCallback(videoCallbackHandle);
        }
        videoEl.pause();
        videoEl.removeAttribute("src");
        videoEl.load();
      }
      if (gl) {
        if (stillTexture) gl.deleteTexture(stillTexture);
        for (const tex of cachedFrames) {
          gl.deleteTexture(tex);
        }
        if (positionBuffer) gl.deleteBuffer(positionBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  const handleStepPointerDown = (
    id: StepId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(id);
    setHintHidden(true);
    dragInfoRef.current = {
      id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: steps[id].x,
      origY: steps[id].y,
    };
  };

  const handleStepPointerMove = (
    id: StepId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const info = dragInfoRef.current;
    const plane = planeRef.current;
    if (!info || info.id !== id || !plane) return;

    const rect = plane.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dxPct = ((e.clientX - info.startClientX) / rect.width) * 100;
    const dyPct = ((e.clientY - info.startClientY) / rect.height) * 100;

    const maxX = id === "qa" ? 72 : 66;
    const maxY = id === "qa" ? 80 : 70;

    const nextX = Math.min(maxX, Math.max(2, info.origX + dxPct));
    const nextY = Math.min(maxY, Math.max(4, info.origY + dyPct));

    setSteps((prev) => ({
      ...prev,
      [id]: { x: nextX, y: nextY },
    }));
  };

  const handleStepPointerUp = (
    id: StepId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!dragInfoRef.current || dragInfoRef.current.id !== id) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragInfoRef.current = null;
    setDraggingId(null);
    setSaveState("saving");
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(() => {
      setSaveState("saved");
    }, 650);
  };

  const handleUndo = () => {
    setSteps(INITIAL_STEPS);
    setZoom(80);
    setHintHidden(false);
    setSaveState("saved");
  };

  const handleZoomOut = () => setZoom((z) => Math.max(60, z - 10));
  const handleZoomIn = () => setZoom((z) => Math.min(110, z + 10));

  const scaleFactor = zoom / 80;

  return (
    <section id="codeit-hero" ref={heroRef} className="codeit-hero-scope">
      {/* Navbar */}
      <header className="ch-nav">
        <div className="ch-nav-left">
          <a
            href="#codeit-hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="ch-brand"
          >
            <img
              src="/logo.png"
              alt="Logo CodeIt — Jasa Pembuatan Website Modern"
              className="ch-logo-img"
            />
            <span className="ch-brand-name">CodeIt</span>
          </a>

          <nav aria-label="Navigasi utama" className="ch-nav-links">
            <a
              href="#paket"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("paket");
              }}
              className="ch-nav-link"
            >
              Layanan
            </a>
            <a
              href="#portofolio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("portofolio");
              }}
              className="ch-nav-link"
            >
              Portofolio
            </a>
            <a
              href="#konsultasi-wa"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("konsultasi-wa");
              }}
              className="ch-nav-link"
            >
              Solusi
            </a>
            <a
              href="#paket"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("paket");
              }}
              className="ch-nav-link"
            >
              Harga
            </a>
            <a
              href="#cara-kerja"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("cara-kerja");
              }}
              className="ch-nav-link"
            >
              Proses
            </a>
          </nav>
        </div>

        <div className="ch-nav-ctas">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ch-btn-outline"
          >
            Konsultasi
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ch-btn-solid"
          >
            Mulai Proyek
          </a>
        </div>
      </header>

      {/* Centred Hero Copy */}
      <div className="ch-copy">
        <h1 className="ch-h1 ch-anim-2">
          <span className="ch-sr-only">CodeIt — Jasa Pembuatan </span>
          Website modern
          <br />
          untuk bisnis beda kelas
        </h1>

        <p className="ch-sub ch-anim-3">
          Dari landing page hingga sistem CRM &amp; ERP, semua dirancang rapi, cepat,
          dan tanpa ribet teknis.
        </p>

        <div className="ch-copy-actions ch-anim-4">
          <button
            type="button"
            onClick={() => scrollToSection("cara-kerja")}
            className="ch-btn-explore"
          >
            Lihat Layanan
          </button>

          <a
            href="#portofolio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("portofolio");
            }}
            className="ch-link-portfolio"
          >
            <span aria-hidden="true">▷</span>
            <span>Lihat portofolio</span>
          </a>
        </div>
      </div>

      {/* Interactive 3D-Tilting Pipeline Dashboard Behind Grass */}
      <div className="ch-dash-stage">
        <div className="ch-dash-rise">
          <div ref={dashRef} className="ch-dash">
            {/* Left Sidebar */}
            <aside className="ch-sidebar" aria-label="Workspace menu">
              <div className="ch-sb-head">
                <span className="ch-sb-logo">CodeIt</span>
                <span className="ch-sb-collapse" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="2"
                      y="2.5"
                      width="12"
                      height="11"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <line
                      x1="6"
                      y1="2.5"
                      x2="6"
                      y2="13.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                  </svg>
                </span>
              </div>

              <div className="ch-sb-search">
                <span className="ch-sb-search-left">
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Cari proyek…</span>
                </span>
                <span className="ch-sb-kbd">⌘ F</span>
              </div>

              <div className="ch-sb-label">WORKSPACE</div>

              <div className="ch-sb-nav">
                <div className="ch-sb-item">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.3" />
                    <rect x="9" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.3" />
                    <rect x="2" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.3" />
                    <rect x="9" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  <span>Overview</span>
                </div>
                <div className="ch-sb-item is-active">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.3" />
                    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M6 4h3a3 3 0 0 1 3 3v3" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  <span>Project Flow</span>
                </div>
                <div className="ch-sb-item">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M2.8 8h10.4M8 2.5c1.8 2 1.8 9 0 11" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span>Domain &amp; SSL</span>
                </div>
                <div className="ch-sb-item">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2.5" y="3" width="11" height="10" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M2.5 6.5h11" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  <span>Templates</span>
                </div>
              </div>
            </aside>

            {/* Right Main Panel */}
            <div className="ch-main">
              {/* Top Bar */}
              <div className="ch-topbar">
                <div className="ch-crumbs">
                  <span>Clients</span>
                  <span>/</span>
                  <span>Web &amp; CRM</span>
                  <span>/</span>
                  <strong>Launch Pipeline</strong>
                </div>

                <div className="ch-top-actions">
                  <button type="button" className="ch-icon-circle" aria-label="Pesan">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3 3.5h10v7H6.5L3.5 13V3.5z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </button>
                  <button type="button" className="ch-icon-circle" aria-label="Notifikasi">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M4.5 10.5v-3a3.5 3.5 0 1 1 7 0v3l1.2 1.5H3.3l1.2-1.5z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </button>
                  <span className="ch-ai-pill">Get AI Audit ✧</span>
                  <span className="ch-av ch-av-0 ch-av-top" aria-hidden="true" />
                </div>
              </div>

              {/* Dotted Work Area */}
              <div className="ch-work">
                {/* Floating Title Pill Bar */}
                <div className="ch-titlebar">
                  <div className="ch-tb-left">
                    <span className="ch-tb-title">← Website &amp; Sistem CRM</span>
                    <span className="ch-status-tag">IN PROGRESS</span>
                  </div>

                  <div className="ch-tb-right">
                    <span
                      className={`ch-saved ${saveState === "saving" ? "is-saving" : ""}`}
                    >
                      <span aria-hidden="true">⟳</span>
                      <span>
                        {saveState === "saving" ? "Saving…" : "Saved just now"}
                      </span>
                    </span>

                    <span className="ch-av-stack" aria-hidden="true">
                      <span className="ch-av ch-av-1 ch-av-sm" />
                      <span className="ch-av ch-av-2 ch-av-sm" />
                      <span className="ch-av ch-av-3 ch-av-sm" />
                    </span>

                    <span className="ch-tb-div" aria-hidden="true" />

                    <button type="button" className="ch-btn-brief">
                      Save Brief
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLive((prev) => !prev)}
                      className={`ch-btn-launch ${isLive ? "is-live" : ""}`}
                    >
                      {isLive ? "Live ✓" : "Launch Live"}
                    </button>
                    <span className="ch-tb-more" aria-hidden="true">
                      ⋮
                    </span>
                  </div>
                </div>

                {/* Controls Row: Undo/Redo, Drag Hint, Zoom */}
                <div className="ch-controls-row">
                  <div className="ch-pill-group">
                    <button
                      type="button"
                      onClick={handleUndo}
                      aria-label="Reset pipeline"
                      className="ch-pill-btn"
                    >
                      ↺
                    </button>
                    <button
                      type="button"
                      aria-label="Redo pipeline"
                      className="ch-pill-btn"
                    >
                      ↻
                    </button>
                  </div>

                  <div className="ch-controls-right">
                    <span
                      className={`ch-drag-hint ${hintHidden ? "is-hidden" : ""}`}
                    >
                      <span aria-hidden="true">✥</span>
                      <span>Drag the steps</span>
                    </span>

                    <div className="ch-pill-group">
                      <button
                        type="button"
                        onClick={handleZoomOut}
                        aria-label="Perkecil kanvas"
                        className="ch-pill-btn"
                      >
                        −
                      </button>
                      <span className="ch-zoom-pct">{zoom}%</span>
                      <button
                        type="button"
                        onClick={handleZoomIn}
                        aria-label="Perbesar kanvas"
                        className="ch-pill-btn"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Pipeline Draggable Canvas */}
                <div className="ch-canvas-wrap">
                  <div
                    ref={planeRef}
                    className="ch-canvas-plane"
                    style={{ transform: `scale(${scaleFactor})` }}
                  >
                    {/* Marching Dashed Orange Connectors */}
                    <svg className="ch-svg-lines" aria-hidden="true">
                      {connectors.qa && (
                        <path className="ch-conn-path" d={connectors.qa} />
                      )}
                      {connectors.dev && (
                        <path className="ch-conn-path" d={connectors.dev} />
                      )}
                    </svg>

                    {/* Step 1: Discovery */}
                    <div
                      ref={stepDiscoveryRef}
                      onPointerDown={(e) => handleStepPointerDown("discovery", e)}
                      onPointerMove={(e) => handleStepPointerMove("discovery", e)}
                      onPointerUp={(e) => handleStepPointerUp("discovery", e)}
                      onPointerCancel={(e) => handleStepPointerUp("discovery", e)}
                      style={{
                        left: `${steps.discovery.x}%`,
                        top: `${steps.discovery.y}%`,
                      }}
                      className={`ch-step-node ${draggingId === "discovery" ? "is-dragging" : ""
                        }`}
                    >
                      <div className="ch-step-card">
                        <div className="ch-card-head-lilac">
                          <span>Discovery</span>
                          <span>⋮</span>
                        </div>
                        <div className="ch-card-body">
                          Brief &amp; UI/UX wireframe disetujui
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Revisi & QA Check Pill */}
                    <div
                      ref={stepQaRef}
                      onPointerDown={(e) => handleStepPointerDown("qa", e)}
                      onPointerMove={(e) => handleStepPointerMove("qa", e)}
                      onPointerUp={(e) => handleStepPointerUp("qa", e)}
                      onPointerCancel={(e) => handleStepPointerUp("qa", e)}
                      style={{
                        left: `${steps.qa.x}%`,
                        top: `${steps.qa.y}%`,
                      }}
                      className={`ch-step-node ${draggingId === "qa" ? "is-dragging" : ""
                        }`}
                    >
                      <div className="ch-step-pill">
                        <span className="ch-red-disc" aria-hidden="true">
                          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                            <path
                              d="M3.5 8.5l3 3 6-6.5"
                              stroke="currentColor"
                              strokeWidth="2.1"
                            />
                          </svg>
                        </span>
                        <span>Revisi &amp; QA Check</span>
                      </div>
                    </div>

                    {/* Step 3: Development */}
                    <div
                      ref={stepDevRef}
                      onPointerDown={(e) => handleStepPointerDown("development", e)}
                      onPointerMove={(e) => handleStepPointerMove("development", e)}
                      onPointerUp={(e) => handleStepPointerUp("development", e)}
                      onPointerCancel={(e) => handleStepPointerUp("development", e)}
                      style={{
                        left: `${steps.development.x}%`,
                        top: `${steps.development.y}%`,
                      }}
                      className={`ch-step-node ${draggingId === "development" ? "is-dragging" : ""
                        }`}
                    >
                      <div className="ch-step-card">
                        <div className="ch-card-head-plain">
                          <span>Development</span>
                          <span>⋮</span>
                        </div>
                        <div className="ch-card-body">
                          Build responsive UI &amp; CRM
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right-Hand Inspector Panel */}
                <aside className="ch-prop-panel" aria-label="Step inspector">
                  <div className="ch-prop-head">
                    <div className="ch-prop-title-wrap">
                      <span className="ch-orange-disc" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M5 4.5L2 8l3 3.5M11 4.5L14 8l-3 3.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                          />
                        </svg>
                      </span>
                      <span>Development</span>
                    </div>
                    <span className="ch-prop-close" aria-hidden="true">
                      ×
                    </span>
                  </div>

                  <div className="ch-prop-field">
                    <span>Build responsive UI &amp; CRM</span>
                    <span aria-hidden="true">✎</span>
                  </div>

                  <div className="ch-prop-sub">Next Step</div>

                  <div className="ch-prop-field">
                    <span>Deploy ke domain utama</span>
                    <span aria-hidden="true">⌄</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grass Hills Shader Canvas */}
      <div className="ch-hills-wrap" aria-hidden="true">
        {webglFailed ? (
          <div className="ch-hills-fallback" />
        ) : (
          <canvas ref={canvasRef} className="ch-hills-canvas" />
        )}
      </div>
    </section>
  );
}
