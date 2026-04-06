import { useState, useEffect } from "react";

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

const pad = (n) => String(n).padStart(2, "0");

const styles = {
  root: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0d0d0f",
    fontFamily: "'Rajdhani', sans-serif",
    padding: "2rem 1rem",
  },
  card: {
    background: "#141416",
    border: "1px solid #2a2a2e",
    borderRadius: "20px",
    padding: "2.5rem 3rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 0 60px rgba(0,0,0,0.6)",
  },
  tzLabel: {
    fontSize: "11px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#555",
    fontFamily: "'Rajdhani', sans-serif",
  },
  timeDisplay: {
    display: "flex",
    alignItems: "center",
  },
  timeSegment: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  timeDigits: {
    fontSize: "clamp(52px, 10vw, 76px)",
    fontWeight: 400,
    color: "#e8e6e0",
    lineHeight: 1,
    letterSpacing: "0.04em",
    fontFamily: "'Share Tech Mono', monospace",
  },
  timeSep: (blink) => ({
    fontSize: "clamp(40px, 8vw, 60px)",
    color: "#444",
    lineHeight: 1,
    fontFamily: "'Share Tech Mono', monospace",
    padding: "0 2px",
    marginTop: "-4px",
    opacity: blink ? 0.2 : 1,
    transition: "opacity 0.1s",
  }),
  timeUnit: {
    fontSize: "10px",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "#444",
    marginTop: "4px",
  },
  ampm: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: "18px",
    color: "#666",
    alignSelf: "flex-end",
    paddingBottom: "12px",
    paddingLeft: "6px",
    letterSpacing: "0.05em",
  },
  barWrap: {
    width: "100%",
    height: "2px",
    background: "#222",
    borderRadius: "2px",
    overflow: "hidden",
  },
  bar: (pct) => ({
    height: "100%",
    width: `${pct}%`,
    background: "#888",
    borderRadius: "2px",
    transition: "width 0.9s linear",
  }),
  divider: {
    width: "100%",
    height: "1px",
    background: "#222",
  },
  dateRow: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },
  dateChip: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
  },
  dateVal: {
    fontSize: "18px",
    fontWeight: 500,
    color: "#c8c6c0",
    fontFamily: "'Share Tech Mono', monospace",
  },
  dateLbl: {
    fontSize: "10px",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "#444",
  },
  dot: {
    width: "3px",
    height: "3px",
    borderRadius: "50%",
    background: "#333",
    marginTop: "-10px",
  },
  controls: {
    display: "flex",
    gap: "8px",
    marginTop: "0.25rem",
  },
  btn: (active) => ({
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: "12px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    padding: "6px 16px",
    borderRadius: "8px",
    border: active ? "1px solid #555" : "1px solid #2a2a2e",
    background: active ? "#222" : "transparent",
    color: active ? "#e8e6e0" : "#555",
    cursor: "pointer",
    transition: "all 0.15s",
  }),
};

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());
  const [use24, setUse24] = useState(true);
  const [blink, setBlink] = useState(true);
  const [timezone, setTimezone] = useState("Local Time");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setTimezone(tz.replace(/_/g, " "));
    } catch {}
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
      setBlink((b) => !b);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  let hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const ampm = hours >= 12 ? "PM" : "AM";

  if (!use24) {
    hours = hours % 12 || 12;
  }

  const secPct = (seconds / 59) * 100;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@300;400;600&display=swap"
        rel="stylesheet"
      />
      <div style={styles.root}>
        <div style={styles.card}>
          <span style={styles.tzLabel}>{timezone}</span>

          <div style={styles.timeDisplay}>
            <div style={styles.timeSegment}>
              <span style={styles.timeDigits}>{pad(hours)}</span>
              <span style={styles.timeUnit}>hours</span>
            </div>
            <span style={styles.timeSep(blink)}>:</span>
            <div style={styles.timeSegment}>
              <span style={styles.timeDigits}>{pad(minutes)}</span>
              <span style={styles.timeUnit}>minutes</span>
            </div>
            <span style={styles.timeSep(blink)}>:</span>
            <div style={styles.timeSegment}>
              <span style={styles.timeDigits}>{pad(seconds)}</span>
              <span style={styles.timeUnit}>seconds</span>
            </div>
            {!use24 && <span style={styles.ampm}>{ampm}</span>}
          </div>

          <div style={styles.barWrap}>
            <div style={styles.bar(secPct)} />
          </div>

          <div style={styles.divider} />

          <div style={styles.dateRow}>
            <div style={styles.dateChip}>
              <span style={styles.dateVal}>{DAYS[time.getDay()]}</span>
              <span style={styles.dateLbl}>day</span>
            </div>
            <div style={styles.dot} />
            <div style={styles.dateChip}>
              <span style={styles.dateVal}>{pad(time.getDate())}</span>
              <span style={styles.dateLbl}>date</span>
            </div>
            <div style={styles.dot} />
            <div style={styles.dateChip}>
              <span style={styles.dateVal}>{MONTHS[time.getMonth()]}</span>
              <span style={styles.dateLbl}>month</span>
            </div>
            <div style={styles.dot} />
            <div style={styles.dateChip}>
              <span style={styles.dateVal}>{time.getFullYear()}</span>
              <span style={styles.dateLbl}>year</span>
            </div>
          </div>

          <div style={styles.controls}>
            <button style={styles.btn(use24)} onClick={() => setUse24(true)}>24h</button>
            <button style={styles.btn(!use24)} onClick={() => setUse24(false)}>12h</button>
          </div>
        </div>
      </div>
    </>
  );
}
