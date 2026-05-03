import { useEffect, useState } from "react";

export type AttackStage = "source" | "detected" | "decision" | "response" | "deception" | "contained";

export type AttackType = "Brute Force" | "Traffic Spike" | "Suspicious API" | "Malware Upload";

export type TimelineEntry = {
  id: string;
  time: string;
  kind: "detected" | "high" | "response" | "deception" | "contained";
  title: string;
  detail: string;
};

export type CurrentAttack = {
  id: string;
  ip: string;
  country: string;
  type: AttackType;
  riskScore: number;
  startedAt: number;
  stage: AttackStage;
  requests: number;
};

const COUNTRIES = ["India", "Russia", "Brazil", "China", "Germany", "USA", "Vietnam", "Iran"];
const STAGES: AttackStage[] = ["source", "detected", "decision", "response", "deception", "contained"];

function pad(n: number) {
  return String(n).padStart(2, "0");
}
function nowTime(d = new Date()) {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function randomIP() {
  return `${1 + Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function uid() {
  return Math.random().toString(36).slice(2, 10);
}

type Listener = () => void;

class AttackStore {
  attack: CurrentAttack;
  timeline: TimelineEntry[] = [];
  listeners = new Set<Listener>();
  attacksBlocked = 128;

  constructor() {
    this.attack = this.makeAttack("Brute Force");
    this.attack.stage = "contained";
    this.timeline = [
      { id: uid(), time: nowTime(), kind: "contained", title: "Attack Contained", detail: "Threat neutralized successfully" },
      { id: uid(), time: nowTime(), kind: "deception", title: "Deception Engaged", detail: "Attacker redirected to honeypot" },
      { id: uid(), time: nowTime(), kind: "response", title: "Response Executed", detail: `IP ${this.attack.ip} has been blocked` },
      { id: uid(), time: nowTime(), kind: "high", title: "High Risk Detected", detail: `Risk score: ${this.attack.riskScore.toFixed(1)} / 10` },
      { id: uid(), time: nowTime(), kind: "detected", title: `${this.attack.type} Detected`, detail: "Multiple failed login attempts" },
    ];
  }

  subscribe(l: Listener) {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  }
  emit() {
    this.listeners.forEach((l) => l());
  }

  private makeAttack(type: AttackType): CurrentAttack {
    return {
      id: uid(),
      ip: randomIP(),
      country: pick(COUNTRIES),
      type,
      riskScore: 6 + Math.random() * 3.5,
      startedAt: Date.now(),
      stage: "source",
      requests: 20 + Math.floor(Math.random() * 60),
    };
  }

  simulate(type: AttackType) {
    this.attack = this.makeAttack(type);
    this.attacksBlocked += 1;
    const t0 = nowTime();
    const entry: TimelineEntry = { id: uid(), time: t0, kind: "detected", title: `${type} Detected`, detail: `New incoming threat from ${this.attack.ip}` };
    this.timeline = [entry, ...this.timeline].slice(0, 20);
    this.emit();

    const advance = (idx: number) => {
      if (idx >= STAGES.length) return;
      this.attack = { ...this.attack, stage: STAGES[idx] };
      const stage = STAGES[idx];
      let entry: TimelineEntry | null = null;
      if (stage === "detected") {
        entry = { id: uid(), time: nowTime(), kind: "detected", title: "Signature Matched", detail: `${type} pattern confirmed` };
      } else if (stage === "decision") {
        entry = { id: uid(), time: nowTime(), kind: "high", title: "High Risk Detected", detail: `Risk score: ${this.attack.riskScore.toFixed(1)} / 10` };
      } else if (stage === "response") {
        entry = { id: uid(), time: nowTime(), kind: "response", title: "Response Executed", detail: `IP ${this.attack.ip} has been blocked` };
      } else if (stage === "deception") {
        entry = { id: uid(), time: nowTime(), kind: "deception", title: "Deception Engaged", detail: "Attacker redirected to honeypot" };
      } else if (stage === "contained") {
        entry = { id: uid(), time: nowTime(), kind: "contained", title: "Attack Contained", detail: "Threat neutralized successfully" };
      }
      if (entry) this.timeline = [entry, ...this.timeline].slice(0, 20);
      this.emit();
      setTimeout(() => advance(idx + 1), 900);
    };
    setTimeout(() => advance(1), 700);
  }
}

export const attackStore = new AttackStore();

export function useAttackStore() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const unsub = attackStore.subscribe(() => setTick((t) => t + 1));
    return () => { unsub(); };
  }, []);
  return attackStore;
}

export function elapsed(ms: number) {
  const s = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  const m = Math.floor(s / 60);
  return `${m}m ${pad(s % 60)}s`;
}

export function timeOf(ms: number) {
  return nowTime(new Date(ms));
}
