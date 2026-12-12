import { useEffect, useRef, useState, type RefObject } from "react";

const WIND_VIDEO_URL = "/videos/grass-hills.mp4";
const HILLS_STILL_URL = "/images/grass-hills-still.webp";

/** Both still image and video are pre-cropped to the 1280x388 meadow band. */
const SRC_W = 1280;
const SRC_Y = 0;
const SRC_H = 388;
const TEX_W = 1280;
const TEX_H = 388;

type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (
    callback: (now: number, metadata: { mediaTime: number }) => void
  ) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

interface InteractiveMeadowProps {
  heroRef: RefObject<HTMLElement | null>;
}

/** Cursor-driven WebGL grass hills with pink ridge tips, wind scrubbing, idle sway, and parallax. */
export function InteractiveMeadow({ heroRef }: InteractiveMeadowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });
    if (!gl) return;

    if (canvas.width !== TEX_W || canvas.height !== TEX_H) {
      canvas.width = TEX_W;
      canvas.height = TEX_H;
    }

    const pointerTarget = { x: 0.5, y: 0.5 };
    const pointerSmooth = { x: 0.5, y: 0.5 };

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

    let program: WebGLProgram | null = null;
    let positionBuffer: WebGLBuffer | null = null;
    let stillTexture: WebGLTexture | null = null;
    const cachedFrames: WebGLTexture[] = [];
    let uTexALoc: WebGLUniformLocation | null = null;
    let uTexBLoc: WebGLUniformLocation | null = null;
    let uMixLoc: WebGLUniformLocation | null = null;
    let isDisposed = false;
    let markedReady = false;

    const createTextureFromSource = (
      source: HTMLCanvasElement
    ): WebGLTexture | null => {
      if (isDisposed) return null;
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
          float sky3 = 1.0 - keyAlpha(tex, uv - vec2(0.0, 0.032));
          float sky4 = 1.0 - keyAlpha(tex, uv - vec2(0.0, 0.050));
          float skyL = 1.0 - keyAlpha(tex, uv + vec2(-0.006, -0.016));
          float skyR = 1.0 - keyAlpha(tex, uv + vec2(0.006, -0.016));
          float ridge = clamp(
            sky1 * 0.42 + sky2 * 0.24 + sky3 * 0.14 + sky4 * 0.08 + (skyL + skyR) * 0.06,
            0.0,
            1.0
          );
          float edgeBand = smoothstep(0.06, 0.78, ridge);
          float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
          float shadeBoost = 0.86 + 0.14 * smoothstep(0.08, 0.45, luma);
          vec3 pinkTip = vec3(0.95, 0.44, 0.78);
          rgb = mix(rgb, pinkTip, clamp(edgeBand * shadeBoost * 0.88, 0.0, 0.88));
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

    if (!program) {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      return;
    }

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

    const drawShaderFrame = (texA: WebGLTexture, texB: WebGLTexture, mixAmt: number) => {
      if (!program || isDisposed) return;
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

      if (!markedReady) {
        markedReady = true;
        setWebglReady(true);
      }
    };

    const captureCanvas = document.createElement("canvas");
    captureCanvas.width = TEX_W;
    captureCanvas.height = TEX_H;
    const captureCtx = captureCanvas.getContext("2d");

    // Load cropped still first so shader renders immediately without delay
    const stillImg = new Image();
    stillImg.crossOrigin = "anonymous";
    stillImg.onload = () => {
      if (isDisposed || !captureCtx) return;
      captureCtx.clearRect(0, 0, TEX_W, TEX_H);
      captureCtx.drawImage(stillImg, 0, SRC_Y, SRC_W, SRC_H, 0, 0, TEX_W, TEX_H);
      stillTexture = createTextureFromSource(captureCanvas);
      if (stillTexture && cachedFrames.length === 0) {
        drawShaderFrame(stillTexture, stillTexture, 0);
      }
    };
    stillImg.src = HILLS_STILL_URL;

    // Play hidden video once and cache ~52 frames into WebGL textures; defer src until still paints
    const vid = document.createElement("video") as VideoWithFrameCallback;
    vid.crossOrigin = "anonymous";
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = "none";

    let videoLoadTimer: number | null = null;
    let videoIdleHandle: number | null = null;
    const scheduleVideoLoad = () => {
      if (isDisposed || vid.src) return;
      const startLoad = () => {
        if (isDisposed || vid.src) return;
        vid.preload = "auto";
        vid.src = WIND_VIDEO_URL;
      };
      if (typeof window.requestIdleCallback === "function") {
        videoIdleHandle = window.requestIdleCallback(startLoad, { timeout: 1200 });
      } else {
        videoLoadTimer = globalThis.setTimeout(startLoad, 300);
      }
    };

    if (stillImg.complete && stillImg.naturalWidth > 0) {
      scheduleVideoLoad();
    } else {
      stillImg.addEventListener("load", scheduleVideoLoad, { once: true });
      stillImg.addEventListener("error", scheduleVideoLoad, { once: true });
    }

    let videoCallbackHandle: number | null = null;
    let videoFallbackRaf: number | null = null;
    let lastCaptureTime = -1;
    let finishedCaching = false;

    const captureCurrentFrame = (mediaTime: number) => {
      if (isDisposed || finishedCaching || !captureCtx) return;
      if (cachedFrames.length >= 52) return;
      if (lastCaptureTime < 0 || mediaTime - lastCaptureTime >= 0.18) {
        lastCaptureTime = mediaTime;
        try {
          captureCtx.drawImage(vid, 0, SRC_Y, SRC_W, SRC_H, 0, 0, TEX_W, TEX_H);
          const tex = createTextureFromSource(captureCanvas);
          if (tex) {
            cachedFrames.push(tex);
          }
        } catch {
          // Ignore transient decode errors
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
          // Keep still texture smoothly if autoplay is restricted
        });
      }
      stepCapture();
    });

    vid.addEventListener("ended", () => {
      finishedCaching = true;
      vid.pause();
    });

    let mainRaf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (isDisposed) return;

      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.08;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.08;

      const nx = (pointerSmooth.x - 0.5) * 2;
      const ny = (pointerSmooth.y - 0.5) * 2;

      // Smooth cursor parallax against pointer direction
      const px = -nx * 14;
      const py = -ny * 6;
      canvas.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;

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

      mainRaf = window.requestAnimationFrame(tick);
    };

    mainRaf = window.requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(mainRaf);
      if (videoLoadTimer !== null) {
        globalThis.clearTimeout(videoLoadTimer);
      }
      if (videoIdleHandle !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(videoIdleHandle);
      }
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);

      if (videoFallbackRaf !== null) {
        window.cancelAnimationFrame(videoFallbackRaf);
      }
      if (
        videoCallbackHandle !== null &&
        typeof vid.cancelVideoFrameCallback === "function"
      ) {
        vid.cancelVideoFrameCallback(videoCallbackHandle);
      }
      vid.pause();
      vid.removeAttribute("src");
      vid.load();

      if (stillTexture) gl.deleteTexture(stillTexture);
      for (const tex of cachedFrames) {
        gl.deleteTexture(tex);
      }
      if (positionBuffer) gl.deleteBuffer(positionBuffer);
      if (program) gl.deleteProgram(program);
    };
  }, [heroRef]);

  return (
    <div
      className={`ch-meadow${webglReady ? " is-webgl" : ""}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        width={TEX_W}
        height={TEX_H}
        className="ch-meadow-canvas"
      />
    </div>
  );
}
