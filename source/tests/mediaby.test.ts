// Lage und Animation gelten je Grafik, nicht für alle Grafiken der Ebene (Issue VJ-LINK#1).
import { describe, expect, it } from "vitest";
import { addClip, applyScene, cloneLayer, defaultLayer, defaultShow, editMedia, forgetClip, mediaOf, moveClip, type Scene } from "../src/core/show";
import { parseProject } from "../src/core/project";

const A = "img:a1b2c3d4e5f60708", B = "img:b1b2c3d4e5f60708";
const layer = () => { const l = defaultLayer(); addClip(l, A); addClip(l, B); return l; };

describe("Grafik: eigene Lage und Animation", () => {
  it("eine Grafik drehen lässt die anderen der Ebene in Ruhe", () => {
    const l = layer();
    l.clip = A; editMedia(l, A).anim = "spin";
    expect(mediaOf(l).anim).toBe("spin");
    l.clip = B; expect(mediaOf(l).anim).toBe("pulse");
    // Chase: die Engine tauscht nur den Clip aus
    expect(mediaOf({ ...l, clip: A }).anim).toBe("spin");
  });

  it("älteres Projekt sieht aus wie vorher, Ändern betrifft nur die eine Grafik", () => {
    const p = parseProject(JSON.stringify({ version: 1, layers: [{ clip: A, clips: [A, B], media: { anim: "spin", scale: 0.3 } }] }))!;
    const l = p.layers[0]!;
    expect([mediaOf(l, A).anim, mediaOf(l, B).anim]).toEqual(["spin", "spin"]);
    editMedia(l, A).anim = "none";
    expect(mediaOf(l, A)).toMatchObject({ anim: "none", scale: 0.3 });
    expect(mediaOf(l, B).anim).toBe("spin");
  });

  it("speichern und laden, Ungültiges fällt weg", () => {
    const l = layer(); editMedia(l, A).anim = "spin";
    const raw = JSON.parse(JSON.stringify({ version: 1, layers: [l] }));
    raw.layers[0].mediaBy["img:../../x"] = { anim: "spin" };
    raw.layers[0].mediaBy.tunnel = { anim: "spin" };
    raw.layers[0].mediaBy[B] = { anim: "boom", scale: 1e9 };
    const q = parseProject(JSON.stringify(raw))!.layers[0]!;
    expect(Object.keys(q.mediaBy!).sort()).toEqual([A, B]);
    expect(q.mediaBy![A]!.anim).toBe("spin");
    expect(q.mediaBy![B]).toMatchObject({ anim: "pulse", scale: 4 });
  });

  it("Szenen halten ihre eigenen Werte, ältere Szenen gelten für alle Grafiken", () => {
    const s = defaultShow();
    s.layers[0] = layer(); s.layers[0].clip = A; editMedia(s.layers[0], A).anim = "spin";
    const sc: Scene = { name: "x", layers: [cloneLayer(s.layers[0])] };
    editMedia(s.layers[0], A).anim = "none";
    applyScene(s, sc);
    expect(mediaOf(s.layers[0]).anim).toBe("spin");
    editMedia(s.layers[0], A).anim = "zoom";
    expect(sc.layers[0]!.mediaBy![A]!.anim).toBe("spin"); // nichts geteilt
    const old = cloneLayer(s.layers[0]); delete old.mediaBy; old.media.anim = "float";
    applyScene(s, { name: "alt", layers: [old] });
    expect(mediaOf(s.layers[0]).anim).toBe("float");
  });

  it("wandert beim Verschieben mit und verschwindet beim Löschen", () => {
    const s = defaultShow();
    s.layers[0] = layer(); s.layers[0].clip = A; editMedia(s.layers[0], A).anim = "spin";
    const scenes: Scene[] = [{ name: "x", layers: s.layers.map(cloneLayer) }];
    expect(moveClip(s, scenes, 0, 1, A)).toBe(true);
    expect(mediaOf(s.layers[1]!, A).anim).toBe("spin");
    expect(s.layers[0].mediaBy![A]).toBeUndefined();
    expect(scenes[0]!.layers[1]!.mediaBy![A]!.anim).toBe("spin");
    forgetClip(s, scenes, A);
    expect(s.layers[1]!.mediaBy![A]).toBeUndefined();
    expect(scenes[0]!.layers[1]!.mediaBy![A]).toBeUndefined();
  });
});
