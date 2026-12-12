import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Device = "laptop" | "tablet" | "phone";

const DEVICES: { id: Device; label: string }[] = [
  { id: "laptop", label: "Laptop" },
  { id: "tablet", label: "Tablet" },
  { id: "phone", label: "HP" },
];

/** Natural width and height of each device in px; must match codeit-hero.css. */
const DEVICE_WIDTH: Record<Device, number> = { laptop: 940, tablet: 540, phone: 300 };
const DEVICE_HEIGHT: Record<Device, number> = { laptop: 598, tablet: 642, phone: 600 };

const ROTATE_MS = 3000;
const COMPACT_WIDTH = 700;
const STAGE_FIT_WIDTH = 940;
/** Max scale per device on narrow mobile screens so tablet & phone stay balanced. */
const COMPACT_MAX_SCALE: Record<Device, number> = {
  laptop: 1,
  tablet: 0.62,
  phone: 0.66,
};

const SERVICES = [
  {
    title: "Layanan utama",
    desc: "Kualitas terjamin, tepat waktu",
    color: "#BDF522",
    icon: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z",
  },
  {
    title: "Paket hemat",
    desc: "Harga jelas sesuai kebutuhan",
    color: "#FA51A2",
    icon: "M20 12l-8 8-9-9V3h8zM7.5 7.5h.01",
  },
  {
    title: "Konsultasi gratis",
    desc: "Tanya dulu, tanpa biaya",
    color: "#FE8616",
    icon: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
  },
];

const STATS = [
  { value: "120+", label: "Pelanggan puas" },
  { value: "8 th", label: "Pengalaman" },
  { value: "4,9★", label: "Rating" },
];

const MOBILE_CHECKS = ["Menu ringkas ☰", "Tombol WA besar", "Teks enak dibaca"];

const CHAT_BUBBLE = "M3 21l1.6-4.7A8.5 8.5 0 1 1 7.8 19.6z";

interface SparkleProps {
  className?: string;
  fill: string;
  strokeWidth?: number;
}

export function Sparkle({ className, fill, strokeWidth }: SparkleProps) {
  return (
    <svg aria-hidden="true" viewBox="-50 -50 100 100" className={className}>
      <path
        d="M0,-50 C6,-12 12,-6 50,0 C12,6 6,12 0,50 C-6,12 -12,6 -50,0 C-12,-6 -6,-12 0,-50Z"
        fill={fill}
        stroke={strokeWidth ? "#141414" : undefined}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

interface LineIconProps {
  path: string;
  size: number;
  strokeWidth: number;
}

function LineIcon({ path, size, strokeWidth }: LineIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

/** Sample client website shown inside the device. All content is illustrative. */
function SampleSite() {
  return (
    <div className="ch-screen">
      <div className="ch-site-nav">
        <span className="ch-site-brand">
          <Sparkle fill="#FA51A2" strokeWidth={5} />
          Bisnis Anda
        </span>
        <span className="ch-site-menu">
          <span>Beranda</span>
          <span>Layanan</span>
          <span>Portofolio</span>
          <span>Kontak</span>
        </span>
        <span className="ch-site-contact">Hubungi kami</span>
        <span className="ch-site-burger">
          <span />
          <span />
          <span />
        </span>
      </div>

      <div className="ch-site-hero">
        <div className="ch-site-copy">
          <span className="ch-site-tag">
            <span>Baru</span>Melayani Padang &amp; sekitarnya
          </span>
          <p className="ch-site-head">
            Layanan terpercaya untuk <span>kebutuhan Anda</span>
          </p>
          <p className="ch-site-sub">
            Kualitas terjamin, harga jelas, dan tim yang siap membantu dari
            konsultasi sampai selesai.
          </p>
          <div className="ch-site-btns">
            <span className="ch-site-btn is-primary">
              <LineIcon path={CHAT_BUBBLE} size={14} strokeWidth={2.4} />
              Chat WhatsApp
            </span>
            <span className="ch-site-btn">Lihat layanan</span>
          </div>
          <div className="ch-site-stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p>{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ch-site-visual">
          <div className="ch-visual-lime" />
          <div className="ch-visual-orange" />
          <Sparkle className="ch-visual-star" fill="#FA51A2" strokeWidth={2.5} />
          <Sparkle className="ch-visual-spark" fill="#ffffff" />
          <span className="ch-visual-promo">Promo bulan ini −20%</span>
          <div className="ch-visual-testi">
            <div>
              <span className="ch-testi-av">R</span>
              <span>
                <strong>Rina · Padang</strong>
                <span className="ch-testi-stars">★★★★★</span>
              </span>
            </div>
            <p>“Pelayanannya cepat, ramah, dan hasilnya rapi.”</p>
          </div>
        </div>
      </div>

      <div className="ch-site-services">
        {SERVICES.map((service) => (
          <div key={service.title} className="ch-site-service">
            <span className="ch-service-icon" style={{ background: service.color }}>
              <LineIcon path={service.icon} size={16} strokeWidth={2.2} />
            </span>
            <span className="ch-service-text">
              <strong>{service.title}</strong>
              <span>{service.desc}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DeviceShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<Device>(() =>
    window.innerWidth < COMPACT_WIDTH ? "phone" : "laptop"
  );
  const [pickedByUser, setPickedByUser] = useState(false);
  const [stageWidth, setStageWidth] = useState(() =>
    typeof window !== "undefined"
      ? Math.min(DEVICE_WIDTH.laptop, Math.max(280, window.innerWidth - 32))
      : DEVICE_WIDTH.laptop
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => setStageWidth(stage.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Cycle through the devices after initial page settle until the visitor picks one.
  useEffect(() => {
    if (pickedByUser) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const startDelay = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setDevice((current) => {
          const index = DEVICES.findIndex((d) => d.id === current);
          return DEVICES[(index + 1) % DEVICES.length].id;
        });
      }, ROTATE_MS);
    }, 6500);
    return () => {
      window.clearTimeout(startDelay);
      if (timer) window.clearInterval(timer);
    };
  }, [pickedByUser]);

  const isCompact = stageWidth < COMPACT_WIDTH;
  const getDeviceScale = (target: Device) => {
    const targetMax = isCompact ? COMPACT_MAX_SCALE[target] : 1;
    return Math.min(targetMax, stageWidth / DEVICE_WIDTH[target]);
  };
  const scale = getDeviceScale(device);
  const fixedCompactHeight = Math.max(
    ...DEVICES.map((d) => Math.round(DEVICE_HEIGHT[d.id] * getDeviceScale(d.id)))
  ) + 12;
  const stageStyle =
    stageWidth < STAGE_FIT_WIDTH
      ? { height: `${fixedCompactHeight}px` }
      : undefined;

  return (
    <div className="ch-showcase" data-device={device}>
      <div role="group" aria-label="Pilih perangkat" className="ch-device-picker">
        {DEVICES.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={device === option.id}
            onClick={() => {
              setDevice(option.id);
              setPickedByUser(true);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>

    
      <div
        ref={stageRef}
        className="ch-stage"
        style={stageStyle}
        role="img"
        aria-label="Contoh website bisnis yang menyesuaikan tampilan di laptop, tablet, dan HP"
      >
        <div className="ch-card ch-card-chat">
          <div className="ch-card-chat-head">
            <span>
              <LineIcon path={CHAT_BUBBLE} size={18} strokeWidth={2} />
            </span>
            <strong>Pesan baru masuk</strong>
          </div>
          <p className="ch-card-bubble">
            Halo kak, mau tanya layanan dan harganya dong?
          </p>
          <p className="ch-card-foot">Dari tombol WhatsApp di website</p>
        </div>

        <div className="ch-card ch-card-speed">
          <p className="ch-card-title">Skor kecepatan</p>
          <div className="ch-speed-row">
            <span className="ch-speed-score">96</span>
            <span className="ch-speed-text">Terbuka cepat walau sinyal pas-pasan</span>
          </div>
          <p className="ch-card-foot">Angka contoh</p>
        </div>

        <div className="ch-card ch-card-google">
          <p className="ch-card-title">Muncul di Google</p>
          <div className="ch-google-result">
            <p>bisnisanda.id</p>
            <p>Bisnis Anda · Padang</p>
            <p>
              <span>★★★★★</span> 4,9 · Buka hari ini
            </p>
          </div>
        </div>

        <div className="ch-card ch-card-checks">
          <p className="ch-card-title">Otomatis rapi di HP</p>
          {MOBILE_CHECKS.map((check) => (
            <div key={check} className="ch-check-row">
              <span>
                <LineIcon path="M5 12l5 5 9-10" size={13} strokeWidth={3.5} />
              </span>
              {check}
            </div>
          ))}
        </div>

        <div className="ch-device" style={{ transform: `scale(${scale})` }}>
          <div className="ch-frame">
            <SampleSite />
          </div>
          <div className="ch-laptop-base" />
        </div>
      </div>
    </div>
  );
}
