"use strict";
/* The Laws of Thermodynamics — interactive logic. No external dependencies. */

/* ================= Popup system (one at a time) ================= */
var POPUPS = {
  "z-eq": {
    title: "What is thermal equilibrium?",
    body: "<p>Two systems are in thermal equilibrium when they are in contact and no net heat flows between them. " +
      "At that point their temperatures are equal. Heat only flows while a temperature difference exists, and it " +
      "always flows from the hotter system to the colder one until the difference is gone.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A thermometer only works because of this. Left in a cup of tea, " +
      "the thermometer exchanges heat with the tea until both are at the same temperature — and the number it then shows is the tea's temperature.</p>"
  },
  "z-trans": {
    title: "The transitive property",
    body: "<p>If A is in equilibrium with B, and B is in equilibrium with C, then A is in equilibrium with C — even if A and C " +
      "never touch each other. Try it above: equalise A with B, then B with C, and A and C end up equal too.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> One thermometer can compare two ovens that are in different rooms. " +
      "If the thermometer reads 180 °C in each, the ovens are in equilibrium with each other.</p>"
  },
  "z-temp": {
    title: "Why this defines temperature",
    body: "<p>The zeroth law is what makes temperature a well-defined property at all. Because equilibrium is transitive, " +
      "all systems in equilibrium with each other share one number — the temperature. Without the zeroth law, a thermometer " +
      "reading would have no meaning beyond the thermometer itself.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A fever thermometer, an oven dial and a weather station all report " +
      "the same quantity because they all rely on reaching equilibrium with what they measure.</p>"
  },
  "f-heat": {
    title: "Heat (Q)",
    body: "<p>Heat is energy transferred because of a temperature difference. It is positive when energy flows <em>into</em> " +
      "the system. Heat is energy in transit, not something a system contains — a system contains internal energy, and heat is one way that energy gets in or out.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Holding your hands near a fire warms them by heat transfer; " +
      "the fire is hotter than your hands, so energy flows from fire to hands.</p>"
  },
  "f-work": {
    title: "Work (W)",
    body: "<p>Work is energy transferred by a macroscopic force acting through a distance. In this panel the gas does work when it " +
      "pushes the piston out. Under the physics sign convention used here, W is positive when the system does work on its surroundings, " +
      "and negative when work is done on the system (compression).</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Steam pushing a piston in a steam engine, or the gas in a car cylinder pushing the piston down after the fuel burns.</p>"
  },
  "f-energy": {
    title: "Internal energy (U)",
    body: "<p>Internal energy is all the energy stored inside a system: the kinetic energy of its molecules moving and vibrating, " +
      "plus the potential energy of their interactions. It is a state function — it depends only on the system's current state, " +
      "not on how it got there. That is why ΔU = Q − W always balances, whatever sequence of heating and working you choose.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A gas at a given temperature and volume has a definite internal energy. " +
      "Heat it and compress it in any order and the final internal energy is the same.</p>"
  },
  "f-sign": {
    title: "The sign convention",
    body: "<p><strong>Physics convention (used here):</strong> ΔU = Q − W, where W is work done <em>by</em> the system.</p>" +
      "<p><strong>Chemistry convention:</strong> ΔU = Q + W, where W is work done <em>on</em> the system.</p>" +
      "<p>Both describe the same physics; only the sign of W flips. A chemistry text's W is the negative of a physics text's W. " +
      "Always check which convention a source uses before comparing numbers.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Expanding gas doing 10 J of work: physics says W = +10 J and ΔU = Q − 10 J; " +
      "chemistry says W = −10 J and ΔU = Q + (−10 J). Same result.</p>"
  },
  "f-piston": {
    title: "The piston: work, heating and cooling",
    body: "<p>When the gas expands it pushes the piston out and does work, spending internal energy — so it cools. When the piston is " +
      "pushed in, work is done on the gas, adding internal energy — so it warms. This is why a bicycle pump gets hot as you compress air, " +
      "and why a spray can cools as gas escapes and expands.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A diesel engine has no spark plug: it compresses air so fast that the work done on the air heats it " +
      "enough to ignite the fuel.</p>"
  },
  "s-entropy": {
    title: "Entropy (S)",
    body: "<p>Entropy measures how spread out energy is — equivalently, the number of microscopic arrangements a system can be in. " +
      "The second law says the entropy of an isolated system never decreases: energy spreads out, it never spontaneously gathers itself up. " +
      "For a reversible heat transfer, ΔS = Q/T; the total change here is the entropy gained by the cold reservoir minus the entropy lost by the hot one, " +
      "and it is always positive for spontaneous flow.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A drop of ink spreads through water and never un-spreads. The mixed state has far more arrangements — higher entropy — than the separated state.</p>"
  },
  "s-irrev": {
    title: "Irreversibility",
    body: "<p>Spontaneous processes run in one direction only. Heat flows hot to cold, gases expand into a vacuum, ink mixes into water. " +
      "Each of these raises the entropy of the universe. Running one backwards would lower entropy, which the second law forbids — unless work is " +
      "supplied from outside, and the work itself creates at least as much entropy as the reversal removes.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A refrigerator moves heat from cold food to a warm kitchen, but only by consuming electricity. " +
      "The power station that supplies that electricity produces more entropy than the fridge removes.</p>"
  },
  "s-carnot": {
    title: "The Carnot limit",
    body: "<p>No engine operating between a hot reservoir at T<sub>h</sub> and a cold reservoir at T<sub>c</sub> can exceed the efficiency " +
      "η = 1 − T<sub>c</sub>/T<sub>h</sub>, with temperatures in kelvin. This is a limit set by the second law, not by engineering: even a perfect, " +
      "frictionless engine must dump some heat to the cold reservoir, because converting all the heat to work would leave the entropy of the universe unchanged, " +
      "and the engine's own entropy must not decrease.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A power station with steam at 600 K rejecting heat at 300 K can never exceed 50% efficiency, " +
      "whatever its design. Real stations manage roughly 35–40%.</p>"
  },
  "s-engine": {
    title: "The heat engine",
    body: "<p>A heat engine takes heat Q<sub>h</sub> from the hot reservoir, turns part of it into work W, and dumps the remainder Q<sub>c</sub> " +
      "to the cold reservoir: W = Q<sub>h</sub> − Q<sub>c</sub>. The waste heat is not an engineering failure — it is required by the second law. " +
      "Move the temperature sliders above and watch the maximum possible work change.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> A car engine burns fuel to make hot gas, extracts work from its expansion, and throws away the rest " +
      "as heat in the exhaust and the radiator.</p>"
  },
  "s-reverse": {
    title: "Why the reverse flow is forbidden",
    body: "<p>Moving heat from cold to hot without work would lower the total entropy: the cold reservoir would lose more entropy " +
      "(Q/T<sub>c</sub>) than the hot reservoir would gain (Q/T<sub>h</sub>). The second law forbids a net decrease, so the flow cannot happen spontaneously.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> An ice cube never makes your drink colder by taking heat <em>from</em> the drink and giving it to the warmer room. " +
      "A fridge does move heat that way — but only by plugging it in and paying with work.</p>"
  },
  "t-zero": {
    title: "Absolute zero",
    body: "<p>Absolute zero, 0 K = −273.15 °C, is the lowest temperature that can exist. At 0 K a perfect crystal has exactly one possible arrangement " +
      "of its atoms, so its entropy is S = k<sub>B</sub> ln 1 = 0. Thermal motion stops in the classical picture — though quantum zero-point motion remains, " +
      "so even at absolute zero atoms are not perfectly still.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Superconductors and superfluid helium only appear within a few kelvin of absolute zero, " +
      "where thermal jiggling is almost gone.</p>"
  },
  "t-residual": {
    title: "Residual entropy",
    body: "<p>The third law's zero-entropy claim applies to a <em>perfect</em> crystal. Real crystals can freeze disorder in place. Ice keeps its hydrogen atoms " +
      "disordered even at 0 K, leaving a residual entropy of about 3.4 J mol<sup>−1</sup> K<sup>−1</sup> (Pauling's estimate). Carbon monoxide keeps " +
      "a similar orientational disorder, worth a few J mol<sup>−1</sup> K<sup>−1</sup>. The disorder is locked in because the molecules cannot rearrange at such low temperatures.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Calorimetry on ice down to near 0 K finds entropy left over that the perfect-crystal prediction misses — " +
      "direct evidence of frozen-in disorder.</p>"
  },
  "t-unattain": {
    title: "Unattainability",
    body: "<p>Every cooling step removes only a fraction of the thermal energy that remains, so the temperature is halved, never zeroed. Reaching 0 K would " +
      "take infinitely many steps — which is why the third law is often stated as: absolute zero cannot be reached in a finite number of operations.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Laboratories using laser cooling and adiabatic demagnetisation have reached tens of picokelvin " +
      "(10<sup>−11</sup> K) — astonishingly cold, and still not zero.</p>"
  },
  "t-crystal": {
    title: "The perfect crystal",
    body: "<p>A perfect crystal at 0 K has exactly one microstate, so S = k<sub>B</sub> ln W = k<sub>B</sub> ln 1 = 0. As it warms, entropy grows — " +
      "at low temperatures it follows Debye's law, S ∝ T³, which is why the entropy bar on this panel falls so fast as the temperature halves. " +
      "The third law also gives entropy an absolute zero point: unlike energy, entropy can be measured on an absolute scale.</p>" +
      "<p class=\"example\"><strong>Real-world example:</strong> Tables of standard molar entropies start from zero at 0 K for perfect crystals, and every value above that is built up by measuring heat capacities from near absolute zero upward.</p>"
  }
};

var overlay = document.getElementById("popup-overlay");
var popupTitle = document.getElementById("popup-title");
var popupBody = document.getElementById("popup-body");
var popupClose = document.getElementById("popup-close");
var lastFocused = null;

function openPopup(id) {
  var p = POPUPS[id];
  if (!p) return;
  lastFocused = document.activeElement;
  popupTitle.textContent = p.title;
  popupBody.innerHTML = p.body;
  overlay.hidden = false;
  popupClose.focus();
}
function closePopup() {
  overlay.hidden = true;
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}
popupClose.addEventListener("click", closePopup);
overlay.addEventListener("click", function (e) { if (e.target === overlay) closePopup(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !overlay.hidden) closePopup(); });
document.querySelectorAll("[data-popup]").forEach(function (el) {
  el.addEventListener("click", function () { openPopup(el.getAttribute("data-popup")); });
});

/* ================= Zeroth law ================= */
var zeroth = { A: 90, B: 30, C: 60 };
var zerothAnimating = false;
var tempEls = { A: document.getElementById("temp-a"), B: document.getElementById("temp-b"), C: document.getElementById("temp-c") };
var fillEls = { A: document.getElementById("fill-a"), B: document.getElementById("fill-b"), C: document.getElementById("fill-c") };
var zerothStatus = document.getElementById("zeroth-status");
var contactBtns = ["contact-ab", "contact-bc", "contact-ac"].map(function (id) { return document.getElementById(id); });

function fmtTemp(t) { return (Math.round(t * 10) / 10) + " °C"; }
function renderZeroth() {
  ["A", "B", "C"].forEach(function (k) {
    tempEls[k].textContent = fmtTemp(zeroth[k]);
    fillEls[k].style.width = Math.max(0, Math.min(100, zeroth[k])) + "%";
  });
  var eqAB = Math.abs(zeroth.A - zeroth.B) <= 0.5;
  var eqBC = Math.abs(zeroth.B - zeroth.C) <= 0.5;
  var eqAC = Math.abs(zeroth.A - zeroth.C) <= 0.5;
  var parts = [
    "A and B: " + (eqAB ? "in equilibrium ✓" : "not yet"),
    "B and C: " + (eqBC ? "in equilibrium ✓" : "not yet"),
    "A and C: " + (eqAC ? "in equilibrium ✓" : "not yet")
  ];
  if (eqAB && eqBC && eqAC) {
    zerothStatus.textContent = "All three blocks are in thermal equilibrium at about " + Math.round(zeroth.A) + " °C. A ~ B and B ~ C, so A ~ C — the transitive property.";
  } else {
    zerothStatus.textContent = parts.join(" · ") + ".";
  }
}
function allInEquilibrium() {
  return Math.abs(zeroth.A - zeroth.B) <= 0.5 && Math.abs(zeroth.B - zeroth.C) <= 0.5 && Math.abs(zeroth.A - zeroth.C) <= 0.5;
}
function contact(pair) {
  if (zerothAnimating) return;
  var a = pair[0], b = pair[1];
  if (Math.abs(zeroth[a] - zeroth[b]) <= 0.5) {
    renderZeroth();
    if (!allInEquilibrium()) {
      zerothStatus.textContent = a + " and " + b + " are already in equilibrium — no heat flows between them.";
    }
    return;
  }
  zerothAnimating = true;
  contactBtns.forEach(function (btn) { btn.disabled = true; });
  var startA = zeroth[a], startB = zeroth[b];
  var target = (startA + startB) / 2;
  var steps = 12, i = 0;
  var timer = setInterval(function () {
    i++;
    var f = i / steps;
    zeroth[a] = startA + (target - startA) * f;
    zeroth[b] = startB + (target - startB) * f;
    renderZeroth();
    if (i >= steps) {
      clearInterval(timer);
      zeroth[a] = target; zeroth[b] = target;
      renderZeroth();
      zerothAnimating = false;
      contactBtns.forEach(function (btn) { btn.disabled = false; });
    }
  }, 75);
}
document.getElementById("contact-ab").addEventListener("click", function () { contact(["A", "B"]); });
document.getElementById("contact-bc").addEventListener("click", function () { contact(["B", "C"]); });
document.getElementById("contact-ac").addEventListener("click", function () { contact(["A", "C"]); });
document.getElementById("zeroth-reset").addEventListener("click", function () {
  zeroth = { A: 90, B: 30, C: 60 };
  renderZeroth();
  zerothStatus.textContent = "No two blocks are in equilibrium yet. Bring a pair into contact.";
});
renderZeroth();

/* ================= First law ================= */
var first = { Q: 0, W: 0, V: 70 };
var gasRect = document.getElementById("gas-rect");
var pistonRect = document.getElementById("piston-rect");
var gasDots = document.getElementById("gas-dots");
var dotFracs = [];
gasDots.querySelectorAll("circle").forEach(function (c) {
  dotFracs.push({ cx: parseFloat(c.getAttribute("cx")), frac: (parseFloat(c.getAttribute("cy")) - 120) / 92 });
});
var roQ = document.getElementById("ro-q"), roW = document.getElementById("ro-w"), roU = document.getElementById("ro-u");
var liveEq = document.getElementById("live-equation");
var uFill = document.getElementById("u-meter-fill");
var firstNote = null;
function firstNoteEl() {
  if (!firstNote) {
    firstNote = document.createElement("p");
    firstNote.className = "panel-note";
    firstNote.id = "first-note";
    document.querySelector(".first-stage").appendChild(firstNote);
  }
  return firstNote;
}
function renderFirst() {
  var dU = first.Q - first.W;
  roQ.textContent = first.Q + " J";
  roW.textContent = first.W + " J";
  roU.textContent = dU + " J";
  liveEq.textContent = "ΔU = Q − W = " + first.Q + " J − " + first.W + " J = " + dU + " J";
  // Piston geometry: gas height 0.92 * V, bottom of cylinder interior at y = 212.
  var h = 0.92 * first.V;
  var gasTop = 212 - h;
  gasRect.setAttribute("y", gasTop.toFixed(1));
  gasRect.setAttribute("height", h.toFixed(1));
  pistonRect.setAttribute("y", (gasTop - 16).toFixed(1));
  gasDots.querySelectorAll("circle").forEach(function (c, i) {
    c.setAttribute("cy", (gasTop + dotFracs[i].frac * h).toFixed(1));
  });
  // Gas colour: cold blue at low U, hot red at high U.
  var t = Math.max(0, Math.min(1, (dU + 40) / 120));
  var r = Math.round(56 + (239 - 56) * t), g = Math.round(189 - (189 - 68) * t), b = Math.round(248 - (248 - 68) * t);
  gasRect.setAttribute("fill", "rgb(" + r + "," + g + "," + b + ")");
  uFill.style.width = (t * 100).toFixed(0) + "%";
}
document.getElementById("add-heat").addEventListener("click", function () { first.Q += 10; renderFirst(); });
document.getElementById("remove-heat").addEventListener("click", function () { first.Q -= 10; renderFirst(); });
document.getElementById("expand").addEventListener("click", function () {
  if (first.V >= 100) { firstNoteEl().textContent = "The piston is fully extended — it cannot expand further."; return; }
  firstNoteEl().textContent = "";
  first.W += 10; first.V = Math.min(100, first.V + 8); renderFirst();
});
document.getElementById("compress").addEventListener("click", function () {
  if (first.V <= 40) { firstNoteEl().textContent = "The piston is fully compressed — it cannot go further."; return; }
  firstNoteEl().textContent = "";
  first.W -= 10; first.V = Math.max(40, first.V - 8); renderFirst();
});
document.getElementById("first-reset").addEventListener("click", function () {
  first = { Q: 0, W: 0, V: 70 };
  if (firstNote) firstNote.textContent = "";
  renderFirst();
});
renderFirst();

/* ================= Second law ================= */
var second = { Th: 500, Tc: 300, dS: 0 };
var sliderTh = document.getElementById("slider-th");
var sliderTc = document.getElementById("slider-tc");
var tempHot = document.getElementById("temp-hot"), tempCold = document.getElementById("temp-cold");
var thVal = document.getElementById("th-val"), tcVal = document.getElementById("tc-val");
var etaValue = document.getElementById("eta-value");
var etaTh = document.getElementById("eta-th"), etaTc = document.getElementById("eta-tc");
var engineQh = document.getElementById("engine-qh"), engineQc = document.getElementById("engine-qc"), engineW = document.getElementById("engine-w");
var engineWText = document.getElementById("engine-w-text"), engineQcText = document.getElementById("engine-qc-text");
var entropyFill = document.getElementById("entropy-fill");
var entropyValue = document.getElementById("entropy-value");
var entropyNote = document.getElementById("entropy-note");
var flowPath = document.getElementById("flow-path");
var flowLabel = document.getElementById("flow-label");
var reverseMsg = document.getElementById("reverse-msg");

function renderSecond() {
  tempHot.textContent = second.Th + " K";
  tempCold.textContent = second.Tc + " K";
  thVal.textContent = second.Th + " K";
  tcVal.textContent = second.Tc + " K";
  var eta = 1 - second.Tc / second.Th;
  etaValue.textContent = (eta * 100).toFixed(0) + "%";
  etaTh.textContent = second.Th;
  etaTc.textContent = second.Tc;
  var W = 100 * eta, Qc = 100 - W;
  engineQh.textContent = "Qh = 100 J";
  engineQc.textContent = "Qc = " + Qc.toFixed(0) + " J";
  engineW.textContent = "W = " + W.toFixed(0) + " J";
  engineWText.textContent = W.toFixed(0) + " J";
  engineQcText.textContent = Qc.toFixed(0) + " J";
  entropyValue.textContent = second.dS.toFixed(5) + " J/K";
  entropyFill.style.width = Math.min(100, (second.dS / 0.1) * 100).toFixed(1) + "%";
  if (second.dS === 0) entropyNote.textContent = "No heat has flowed yet. Entropy has not changed.";
}
sliderTh.addEventListener("input", function () {
  second.Th = parseInt(sliderTh.value, 10);
  if (second.Th <= second.Tc + 50) { second.Tc = second.Th - 50; sliderTc.value = second.Tc; }
  renderSecond();
});
sliderTc.addEventListener("input", function () {
  second.Tc = parseInt(sliderTc.value, 10);
  if (second.Tc >= second.Th - 50) { second.Th = second.Tc + 50; sliderTh.value = second.Th; }
  renderSecond();
});
document.getElementById("flow-spontaneous").addEventListener("click", function () {
  var dS = 10 / second.Tc - 10 / second.Th;
  second.dS += dS;
  renderSecond();
  entropyNote.textContent = "10 J flowed from " + second.Th + " K to " + second.Tc + " K: ΔS = 10/" + second.Tc + " − 10/" + second.Th + " = +" + dS.toFixed(5) + " J/K. Total entropy rose, as the second law requires.";
  flowLabel.textContent = "heat flowed hot → cold ✓";
  flowPath.parentElement.classList.add("flowing");
  setTimeout(function () { flowPath.parentElement.classList.remove("flowing"); }, 1400);
});
document.getElementById("flow-reverse").addEventListener("click", function () {
  var dS = 10 / second.Th - 10 / second.Tc;
  reverseMsg.hidden = false;
  reverseMsg.innerHTML = "<strong>Blocked.</strong> Moving 10 J from the cold reservoir (" + second.Tc + " K) to the hot reservoir (" + second.Th + " K) " +
    "would change the total entropy by " + dS.toFixed(5) + " J/K — a decrease, which the second law forbids. A refrigerator can move heat this way, " +
    "but only by doing work, and the work adds more entropy than the transfer removes. " +
    "<button class=\"hotspot\" data-popup=\"s-reverse\" aria-label=\"Open explanation of why the reverse flow is forbidden\">!</button>";
  reverseMsg.querySelector("[data-popup]").addEventListener("click", function () { openPopup("s-reverse"); });
});
document.getElementById("second-reset").addEventListener("click", function () {
  second.dS = 0;
  reverseMsg.hidden = true;
  flowLabel.textContent = "heat flows this way";
  renderSecond();
});
renderSecond();

/* ================= Third law ================= */
var third = { step: 0 };
var STEPS = [];
for (var n = 0; n <= 10; n++) STEPS.push(300 / Math.pow(2, n));
function coolX(n) { return 40 + n * 30; }
function coolY(T) {
  var lo = Math.log10(0.2), hi = Math.log10(300);
  return 190 - ((Math.log10(T) - lo) / (hi - lo)) * 170;
}
var coolingLine = document.getElementById("cooling-line");
var coolingPoints = document.getElementById("cooling-points");
var stepNum = document.getElementById("step-num");
var stepTemp = document.getElementById("step-temp");
var stepEntropy = document.getElementById("step-entropy");
var thirdFill = document.getElementById("third-entropy-fill");
function fmtK(T) {
  if (T >= 100) return Math.round(T) + " K";
  if (T >= 10) return (Math.round(T * 10) / 10) + " K";
  return (Math.round(T * 100) / 100) + " K";
}
function buildCoolingCurve() {
  var pts = STEPS.map(function (T, i) { return coolX(i).toFixed(1) + "," + coolY(T).toFixed(1); }).join(" ");
  coolingLine.setAttribute("points", pts);
  STEPS.forEach(function (T, i) {
    var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", coolX(i));
    c.setAttribute("cy", coolY(T));
    c.setAttribute("r", 9);
    c.setAttribute("fill", "#0e7490");
    c.setAttribute("stroke", "#fff");
    c.setAttribute("stroke-width", "2");
    c.setAttribute("tabindex", "0");
    c.setAttribute("role", "button");
    c.setAttribute("aria-label", "Step " + i + ": temperature " + fmtK(T));
    c.setAttribute("data-step", i);
    c.addEventListener("click", function () { selectStep(i); });
    c.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectStep(i); }
    });
    coolingPoints.appendChild(c);
  });
}
function selectStep(n) {
  third.step = Math.max(0, Math.min(10, n));
  var T = STEPS[third.step];
  stepNum.textContent = third.step;
  stepTemp.textContent = fmtK(T);
  var ratio = Math.pow(T / 300, 3);
  var pct = ratio * 100;
  stepEntropy.textContent = pct >= 0.01 ? pct.toFixed(2) + "%" : pct.toExponential(1) + "%";
  thirdFill.style.width = Math.max(0.5, 100 * (Math.log10(T) - Math.log10(0.2)) / (Math.log10(300) - Math.log10(0.2))).toFixed(1) + "%";
  coolingPoints.querySelectorAll("circle").forEach(function (c, i) {
    c.setAttribute("fill", i === third.step ? "#f59e0b" : "#0e7490");
    c.setAttribute("r", i === third.step ? 11 : 9);
  });
}
document.getElementById("cool-step").addEventListener("click", function () { selectStep(third.step + 1); });
document.getElementById("third-reset").addEventListener("click", function () { selectStep(0); });
buildCoolingCurve();
selectStep(0);
