/**
 * Formula bank for IAL Physics, Chemistry and Biology (Edexcel-style content).
 *
 * Copy of src/data/scienceFormulas.ts in limshare88/sci-arcade. Keep the two in sync.
 *
 * Browser-safe and dependency-free, so Sci-Arcade and Exam Clarity can share it.
 * `latex` is plain LaTeX (render with KaTeX or MathJax); wrap in $...$ for inline use.
 *
 * NOTE: written independently from standard IAL content, not copied from the official
 * Pearson data booklets. Check against your current specification and the official
 * formulae/data booklet (Physics and Chemistry) before relying on it for exams.
 */

export type Subject = "physics" | "chemistry" | "biology";

/** [symbol, meaning, unit?] */
export type FormulaVar = readonly [symbol: string, meaning: string, unit?: string];

export interface ScienceFormula {
  id: string;
  subject: Subject;
  topic: string;
  /** Standard textbook name, lowercase-friendly: matches Exam Clarity's formula tags. */
  name: string;
  latex: string;
  vars: readonly FormulaVar[];
  /** One line: when is this the right tool? */
  useWhen: string;
  /** Other names the same formula goes by. */
  aliases?: readonly string[];
  /**
   * Whether the exam gives it: true = printed on the exam formula list / given in the exam,
   * false = must be learned, undefined = not established from official documents.
   */
  onSheet?: boolean;
}

const L = String.raw;

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const make =
  (subject: Subject) =>
  (
    topic: string,
    name: string,
    latex: string,
    vars: readonly FormulaVar[],
    useWhen: string,
    aliases?: readonly string[],
  ): ScienceFormula => ({
    id: `${subject.slice(0, 3)}-${slug(topic)}-${slug(name)}`,
    subject,
    topic,
    name,
    latex,
    vars,
    useWhen,
    ...(aliases ? { aliases } : {}),
  });

const p = make("physics");
const c = make("chemistry");
const b = make("biology");

/* ------------------------------------------------------------------ PHYSICS */

const PHYSICS: ScienceFormula[] = [
  // Mechanics
  p(
    "Mechanics",
    "suvat: final velocity",
    L`v = u + at`,
    [
      ["v", "final velocity", "m s⁻¹"],
      ["u", "initial velocity", "m s⁻¹"],
      ["a", "acceleration", "m s⁻²"],
      ["t", "time", "s"],
    ],
    "Constant acceleration in a straight line and no displacement involved.",
    ["suvat equations", "equations of motion"],
  ),
  p(
    "Mechanics",
    "suvat: displacement",
    L`s = ut + \tfrac{1}{2}at^2`,
    [
      ["s", "displacement", "m"],
      ["u", "initial velocity", "m s⁻¹"],
      ["a", "acceleration", "m s⁻²"],
      ["t", "time", "s"],
    ],
    "Constant acceleration and no final velocity involved.",
    ["suvat equations", "equations of motion"],
  ),
  p(
    "Mechanics",
    "suvat: velocity squared",
    L`v^2 = u^2 + 2as`,
    [
      ["v", "final velocity", "m s⁻¹"],
      ["u", "initial velocity", "m s⁻¹"],
      ["a", "acceleration", "m s⁻²"],
      ["s", "displacement", "m"],
    ],
    "Constant acceleration and no time involved.",
    ["suvat equations", "equations of motion"],
  ),
  p(
    "Mechanics",
    "suvat: average velocity",
    L`s = \tfrac{1}{2}(u + v)t`,
    [
      ["s", "displacement", "m"],
      ["u", "initial velocity", "m s⁻¹"],
      ["v", "final velocity", "m s⁻¹"],
      ["t", "time", "s"],
    ],
    "Constant acceleration and no acceleration involved.",
    ["suvat equations", "equations of motion"],
  ),
  p(
    "Mechanics",
    "newton's second law",
    L`F = ma`,
    [
      ["F", "resultant force", "N"],
      ["m", "mass", "kg"],
      ["a", "acceleration", "m s⁻²"],
    ],
    "Resultant force on a body of constant mass.",
    ["f = ma"],
  ),
  p(
    "Mechanics",
    "momentum",
    L`p = mv`,
    [
      ["p", "momentum", "kg m s⁻¹"],
      ["m", "mass", "kg"],
      ["v", "velocity", "m s⁻¹"],
    ],
    "Any question about momentum of a moving body.",
  ),
  p(
    "Mechanics",
    "force as rate of change of momentum",
    L`F = \dfrac{\Delta p}{\Delta t}`,
    [
      ["F", "resultant force", "N"],
      ["Δp", "change in momentum", "kg m s⁻¹"],
      ["Δt", "time taken", "s"],
    ],
    "Impacts, collisions and jets, where velocity or mass changes.",
  ),
  p(
    "Mechanics",
    "impulse",
    L`F\Delta t = \Delta p`,
    [
      ["F", "force", "N"],
      ["Δt", "contact time", "s"],
      ["Δp", "change in momentum", "kg m s⁻¹"],
    ],
    "Force over a short contact time. The area under a force-time graph equals impulse.",
  ),
  p(
    "Mechanics",
    "conservation of momentum",
    L`\sum p_{\text{before}} = \sum p_{\text{after}}`,
    [["p", "momentum of each body (with direction)", "kg m s⁻¹"]],
    "Collisions and explosions in a closed system with no external force.",
  ),
  p(
    "Mechanics",
    "weight",
    L`W = mg`,
    [
      ["W", "weight", "N"],
      ["m", "mass", "kg"],
      ["g", "gravitational field strength", "N kg⁻¹"],
    ],
    "Force on a mass due to gravity.",
  ),
  p(
    "Mechanics",
    "moment of a force",
    L`M = Fd`,
    [
      ["M", "moment", "N m"],
      ["F", "force", "N"],
      ["d", "perpendicular distance from pivot", "m"],
    ],
    "Rotation about a pivot. In equilibrium, clockwise moments equal anticlockwise moments.",
    ["principle of moments", "torque"],
  ),
  p(
    "Mechanics",
    "work done",
    L`W = Fs\cos\theta`,
    [
      ["W", "work done", "J"],
      ["F", "force", "N"],
      ["s", "distance moved", "m"],
      ["θ", "angle between force and movement", "°"],
    ],
    "Force moving something. Use the component of force along the movement.",
  ),
  p(
    "Mechanics",
    "kinetic energy",
    L`E_k = \tfrac{1}{2}mv^2`,
    [
      ["E_k", "kinetic energy", "J"],
      ["m", "mass", "kg"],
      ["v", "speed", "m s⁻¹"],
    ],
    "Energy of a moving body.",
  ),
  p(
    "Mechanics",
    "gravitational potential energy",
    L`\Delta E_{\text{grav}} = mg\Delta h`,
    [
      ["ΔE", "change in GPE", "J"],
      ["m", "mass", "kg"],
      ["g", "gravitational field strength", "N kg⁻¹"],
      ["Δh", "change in height", "m"],
    ],
    "Lifting or dropping a mass near Earth's surface.",
    ["gpe"],
  ),
  p(
    "Mechanics",
    "power",
    L`P = \dfrac{W}{t} = Fv`,
    [
      ["P", "power", "W"],
      ["W", "work done or energy transferred", "J"],
      ["t", "time", "s"],
      ["F", "driving force", "N"],
      ["v", "velocity", "m s⁻¹"],
    ],
    "Rate of doing work. Use Fv for steady speed against a resistive force.",
  ),
  p(
    "Mechanics",
    "efficiency",
    L`\text{efficiency} = \dfrac{\text{useful output}}{\text{total input}}`,
    [["output / input", "energy or power (same units)"]],
    "How much of the input becomes useful output. Multiply by 100 for a percentage.",
  ),
  p(
    "Mechanics",
    "density",
    L`\rho = \dfrac{m}{V}`,
    [
      ["ρ", "density", "kg m⁻³"],
      ["m", "mass", "kg"],
      ["V", "volume", "m³"],
    ],
    "Mass per unit volume.",
  ),
  p(
    "Mechanics",
    "pressure",
    L`p = \dfrac{F}{A}`,
    [
      ["p", "pressure", "Pa"],
      ["F", "normal force", "N"],
      ["A", "area", "m²"],
    ],
    "Force spread over an area.",
  ),

  // Materials
  p(
    "Materials",
    "hooke's law",
    L`F = k\Delta x`,
    [
      ["F", "force", "N"],
      ["k", "spring constant", "N m⁻¹"],
      ["Δx", "extension", "m"],
    ],
    "Springs and wires below the limit of proportionality.",
  ),
  p(
    "Materials",
    "elastic strain energy",
    L`E = \tfrac{1}{2}F\Delta x = \tfrac{1}{2}k\Delta x^2`,
    [
      ["E", "elastic energy stored", "J"],
      ["F", "force", "N"],
      ["Δx", "extension", "m"],
      ["k", "spring constant", "N m⁻¹"],
    ],
    "Energy stored in a stretched spring. It is the area under a force-extension graph.",
    ["elastic potential energy"],
  ),
  p(
    "Materials",
    "stress",
    L`\sigma = \dfrac{F}{A}`,
    [
      ["σ", "stress", "Pa"],
      ["F", "force", "N"],
      ["A", "cross-sectional area", "m²"],
    ],
    "Force per unit area in a stretched material.",
  ),
  p(
    "Materials",
    "strain",
    L`\varepsilon = \dfrac{\Delta x}{x}`,
    [
      ["ε", "strain (no unit)"],
      ["Δx", "extension", "m"],
      ["x", "original length", "m"],
    ],
    "Fractional change in length.",
  ),
  p(
    "Materials",
    "young modulus",
    L`E = \dfrac{\sigma}{\varepsilon}`,
    [
      ["E", "Young modulus", "Pa"],
      ["σ", "stress", "Pa"],
      ["ε", "strain"],
    ],
    "Stiffness of a material. It is the gradient of a stress-strain graph in the linear region.",
    ["young's modulus"],
  ),

  // Electricity
  p(
    "Electricity",
    "current",
    L`I = \dfrac{\Delta Q}{\Delta t}`,
    [
      ["I", "current", "A"],
      ["ΔQ", "charge", "C"],
      ["Δt", "time", "s"],
    ],
    "Rate of flow of charge.",
  ),
  p(
    "Electricity",
    "potential difference",
    L`V = \dfrac{W}{Q}`,
    [
      ["V", "potential difference", "V"],
      ["W", "energy transferred", "J"],
      ["Q", "charge", "C"],
    ],
    "Energy transferred per unit charge.",
  ),
  p(
    "Electricity",
    "resistance",
    L`R = \dfrac{V}{I}`,
    [
      ["R", "resistance", "Ω"],
      ["V", "potential difference", "V"],
      ["I", "current", "A"],
    ],
    "Ohm's law for ohmic conductors.",
  ),
  p(
    "Electricity",
    "electrical power",
    L`P = VI = I^2R = \dfrac{V^2}{R}`,
    [
      ["P", "power", "W"],
      ["V", "p.d.", "V"],
      ["I", "current", "A"],
      ["R", "resistance", "Ω"],
    ],
    "Power dissipated in a component. Choose the form that matches the known quantities.",
  ),
  p(
    "Electricity",
    "electrical energy",
    L`E = VIt`,
    [
      ["E", "energy", "J"],
      ["V", "p.d.", "V"],
      ["I", "current", "A"],
      ["t", "time", "s"],
    ],
    "Energy transferred over a given time.",
  ),
  p(
    "Electricity",
    "resistivity",
    L`R = \dfrac{\rho l}{A}`,
    [
      ["R", "resistance", "Ω"],
      ["ρ", "resistivity", "Ω m"],
      ["l", "length", "m"],
      ["A", "cross-sectional area", "m²"],
    ],
    "Resistance of a wire of known material, length and thickness.",
  ),
  p(
    "Electricity",
    "drift velocity",
    L`I = nAvq`,
    [
      ["I", "current", "A"],
      ["n", "charge carriers per unit volume", "m⁻³"],
      ["A", "cross-sectional area", "m²"],
      ["v", "drift velocity", "m s⁻¹"],
      ["q", "charge on each carrier", "C"],
    ],
    "Why current depends on the material (conductor vs semiconductor).",
  ),
  p(
    "Electricity",
    "resistors in series",
    L`R_T = R_1 + R_2 + R_3 + \dots`,
    [["R_T", "total resistance", "Ω"]],
    "Components in one loop. The same current flows through each.",
  ),
  p(
    "Electricity",
    "resistors in parallel",
    L`\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots`,
    [["R_T", "total resistance", "Ω"]],
    "Components on branches. The same p.d. is across each.",
  ),
  p(
    "Electricity",
    "emf and internal resistance",
    L`\varepsilon = I(R + r) = V + Ir`,
    [
      ["ε", "e.m.f.", "V"],
      ["I", "current", "A"],
      ["R", "external resistance", "Ω"],
      ["r", "internal resistance", "Ω"],
      ["V", "terminal p.d.", "V"],
    ],
    "Real cells and batteries where 'lost volts' matter.",
    ["e.m.f.", "lost volts"],
  ),
  p(
    "Electricity",
    "potential divider",
    L`V_{\text{out}} = \dfrac{R_2}{R_1 + R_2}V_{\text{in}}`,
    [
      ["V_out", "output p.d.", "V"],
      ["V_in", "supply p.d.", "V"],
      ["R_1, R_2", "resistances in series", "Ω"],
    ],
    "Sensor circuits (LDR, thermistor) and variable p.d. supplies.",
  ),

  // Waves & optics
  p(
    "Waves",
    "wave speed",
    L`v = f\lambda`,
    [
      ["v", "wave speed", "m s⁻¹"],
      ["f", "frequency", "Hz"],
      ["λ", "wavelength", "m"],
    ],
    "Any wave.",
  ),
  p(
    "Waves",
    "frequency and period",
    L`f = \dfrac{1}{T}`,
    [
      ["f", "frequency", "Hz"],
      ["T", "period", "s"],
    ],
    "Converting between period and frequency.",
  ),
  p(
    "Waves",
    "refractive index",
    L`n = \dfrac{\sin i}{\sin r} = \dfrac{c}{v}`,
    [
      ["n", "refractive index"],
      ["i", "angle of incidence", "°"],
      ["r", "angle of refraction", "°"],
      ["c", "speed of light in vacuum", "m s⁻¹"],
      ["v", "speed in the medium", "m s⁻¹"],
    ],
    "Refraction at a boundary (Snell's law).",
    ["snell's law"],
  ),
  p(
    "Waves",
    "critical angle",
    L`\sin C = \dfrac{1}{n}`,
    [
      ["C", "critical angle", "°"],
      ["n", "refractive index of denser medium"],
    ],
    "Total internal reflection, e.g. optical fibres.",
  ),
  p(
    "Waves",
    "diffraction grating",
    L`n\lambda = d\sin\theta`,
    [
      ["n", "order of maximum"],
      ["λ", "wavelength", "m"],
      ["d", "slit spacing", "m"],
      ["θ", "angle to the maximum", "°"],
    ],
    "Positions of maxima from a grating. d = 1 / lines per metre.",
  ),
  p(
    "Waves",
    "young's double slit",
    L`\lambda = \dfrac{ax}{D}`,
    [
      ["λ", "wavelength", "m"],
      ["a", "slit separation", "m"],
      ["x", "fringe spacing", "m"],
      ["D", "slit-to-screen distance", "m"],
    ],
    "Interference fringes from two coherent sources.",
  ),
  p(
    "Waves",
    "stationary wave on a string",
    L`f = \dfrac{1}{2L}\sqrt{\dfrac{T}{\mu}}`,
    [
      ["f", "fundamental frequency", "Hz"],
      ["L", "string length", "m"],
      ["T", "tension", "N"],
      ["μ", "mass per unit length", "kg m⁻¹"],
    ],
    "Fundamental frequency of a vibrating string.",
  ),
  p(
    "Waves",
    "intensity",
    L`I = \dfrac{P}{A}`,
    [
      ["I", "intensity", "W m⁻²"],
      ["P", "power", "W"],
      ["A", "area", "m²"],
    ],
    "Radiation spreading out. For a point source A = 4πr², so I ∝ 1/r².",
    ["inverse square law"],
  ),

  // Circular motion & SHM
  p(
    "Circular motion",
    "angular speed",
    L`\omega = \dfrac{v}{r} = 2\pi f = \dfrac{2\pi}{T}`,
    [
      ["ω", "angular speed", "rad s⁻¹"],
      ["v", "linear speed", "m s⁻¹"],
      ["r", "radius", "m"],
      ["f", "frequency", "Hz"],
      ["T", "period", "s"],
    ],
    "Anything moving in a circle.",
  ),
  p(
    "Circular motion",
    "centripetal acceleration",
    L`a = \dfrac{v^2}{r} = \omega^2 r`,
    [
      ["a", "centripetal acceleration", "m s⁻²"],
      ["v", "speed", "m s⁻¹"],
      ["ω", "angular speed", "rad s⁻¹"],
      ["r", "radius", "m"],
    ],
    "Acceleration towards the centre of the circle.",
  ),
  p(
    "Circular motion",
    "centripetal force",
    L`F = \dfrac{mv^2}{r} = m\omega^2 r`,
    [
      ["F", "centripetal force", "N"],
      ["m", "mass", "kg"],
      ["v", "speed", "m s⁻¹"],
      ["r", "radius", "m"],
    ],
    "Find what supplies the force (gravity, tension, friction, magnetic force), then equate.",
  ),
  p(
    "Oscillations",
    "shm defining equation",
    L`a = -\omega^2 x`,
    [
      ["a", "acceleration", "m s⁻²"],
      ["ω", "angular frequency", "rad s⁻¹"],
      ["x", "displacement", "m"],
    ],
    "Test for SHM: acceleration proportional to displacement and directed towards the equilibrium position.",
    ["simple harmonic motion"],
  ),
  p(
    "Oscillations",
    "shm displacement",
    L`x = A\cos\omega t`,
    [
      ["x", "displacement", "m"],
      ["A", "amplitude", "m"],
      ["ω", "angular frequency", "rad s⁻¹"],
      ["t", "time", "s"],
    ],
    "Starting from maximum displacement. Use sin ωt if starting from equilibrium.",
  ),
  p(
    "Oscillations",
    "shm maximum speed",
    L`v_{\max} = \omega A`,
    [
      ["v_max", "maximum speed", "m s⁻¹"],
      ["ω", "angular frequency", "rad s⁻¹"],
      ["A", "amplitude", "m"],
    ],
    "Speed at the equilibrium position.",
  ),
  p(
    "Oscillations",
    "shm speed at displacement x",
    L`v = \pm\omega\sqrt{A^2 - x^2}`,
    [
      ["v", "speed", "m s⁻¹"],
      ["ω", "angular frequency", "rad s⁻¹"],
      ["A", "amplitude", "m"],
      ["x", "displacement", "m"],
    ],
    "Speed at a given position in SHM.",
  ),
  p(
    "Oscillations",
    "mass-spring period",
    L`T = 2\pi\sqrt{\dfrac{m}{k}}`,
    [
      ["T", "period", "s"],
      ["m", "mass", "kg"],
      ["k", "spring constant", "N m⁻¹"],
    ],
    "A mass on a spring.",
  ),
  p(
    "Oscillations",
    "simple pendulum period",
    L`T = 2\pi\sqrt{\dfrac{l}{g}}`,
    [
      ["T", "period", "s"],
      ["l", "length", "m"],
      ["g", "gravitational field strength", "N kg⁻¹"],
    ],
    "A simple pendulum with small angles.",
  ),

  // Gravitational & electric fields
  p(
    "Fields",
    "newton's law of gravitation",
    L`F = \dfrac{Gm_1m_2}{r^2}`,
    [
      ["F", "gravitational force", "N"],
      ["G", "gravitational constant", "N m² kg⁻²"],
      ["m_1, m_2", "masses", "kg"],
      ["r", "separation of centres", "m"],
    ],
    "Force between two masses.",
  ),
  p(
    "Fields",
    "gravitational field strength",
    L`g = \dfrac{GM}{r^2}`,
    [
      ["g", "field strength", "N kg⁻¹"],
      ["M", "mass creating the field", "kg"],
      ["r", "distance from centre", "m"],
    ],
    "Field of a planet or star.",
  ),
  p(
    "Fields",
    "gravitational potential",
    L`V_g = -\dfrac{GM}{r}`,
    [
      ["V_g", "gravitational potential", "J kg⁻¹"],
      ["M", "mass", "kg"],
      ["r", "distance from centre", "m"],
    ],
    "Energy needed to escape (escape velocity) and potential differences.",
  ),
  p(
    "Fields",
    "orbital speed",
    L`v = \sqrt{\dfrac{GM}{r}}`,
    [
      ["v", "orbital speed", "m s⁻¹"],
      ["M", "central mass", "kg"],
      ["r", "orbital radius", "m"],
    ],
    "Circular orbits. Gravity provides the centripetal force.",
  ),
  p(
    "Fields",
    "kepler's third law",
    L`T^2 \propto r^3`,
    [
      ["T", "orbital period", "s"],
      ["r", "orbital radius", "m"],
    ],
    "Comparing orbits around the same body.",
  ),
  p(
    "Fields",
    "coulomb's law",
    L`F = \dfrac{Q_1Q_2}{4\pi\varepsilon_0 r^2}`,
    [
      ["F", "electrostatic force", "N"],
      ["Q_1, Q_2", "charges", "C"],
      ["ε₀", "permittivity of free space", "F m⁻¹"],
      ["r", "separation", "m"],
    ],
    "Force between point charges.",
  ),
  p(
    "Fields",
    "electric field strength",
    L`E = \dfrac{F}{Q} = \dfrac{V}{d}`,
    [
      ["E", "field strength", "N C⁻¹ or V m⁻¹"],
      ["F", "force", "N"],
      ["Q", "charge", "C"],
      ["V", "p.d.", "V"],
      ["d", "plate separation", "m"],
    ],
    "Use V/d for a uniform field between parallel plates.",
  ),
  p(
    "Fields",
    "electric field of a point charge",
    L`E = \dfrac{Q}{4\pi\varepsilon_0 r^2}`,
    [
      ["E", "field strength", "N C⁻¹"],
      ["Q", "charge", "C"],
      ["r", "distance", "m"],
    ],
    "Radial field around a point charge.",
  ),
  p(
    "Fields",
    "electric potential of a point charge",
    L`V = \dfrac{Q}{4\pi\varepsilon_0 r}`,
    [
      ["V", "electric potential", "V"],
      ["Q", "charge", "C"],
      ["r", "distance", "m"],
    ],
    "Potential at a distance from a point charge.",
  ),

  // Capacitors
  p(
    "Capacitors",
    "capacitance",
    L`C = \dfrac{Q}{V}`,
    [
      ["C", "capacitance", "F"],
      ["Q", "charge stored", "C"],
      ["V", "p.d.", "V"],
    ],
    "Charge stored per volt.",
  ),
  p(
    "Capacitors",
    "energy stored in a capacitor",
    L`E = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = \dfrac{Q^2}{2C}`,
    [
      ["E", "energy", "J"],
      ["Q", "charge", "C"],
      ["V", "p.d.", "V"],
      ["C", "capacitance", "F"],
    ],
    "The area under a Q-V graph. Choose the form that matches the known quantities.",
  ),
  p(
    "Capacitors",
    "capacitor discharge",
    L`Q = Q_0 e^{-t/RC},\quad I = I_0 e^{-t/RC},\quad V = V_0 e^{-t/RC}`,
    [
      ["Q₀", "initial charge", "C"],
      ["R", "resistance", "Ω"],
      ["C", "capacitance", "F"],
      ["t", "time", "s"],
    ],
    "A capacitor discharging through a resistor. Exponential decay.",
  ),
  p(
    "Capacitors",
    "capacitor charging",
    L`Q = Q_0\left(1 - e^{-t/RC}\right)`,
    [
      ["Q₀", "final charge", "C"],
      ["R", "resistance", "Ω"],
      ["C", "capacitance", "F"],
      ["t", "time", "s"],
    ],
    "A capacitor charging through a resistor.",
  ),
  p(
    "Capacitors",
    "time constant",
    L`\tau = RC`,
    [
      ["τ", "time constant", "s"],
      ["R", "resistance", "Ω"],
      ["C", "capacitance", "F"],
    ],
    "Time for the charge to fall to 1/e (about 37%) of its initial value.",
  ),

  // Magnetic fields & induction
  p(
    "Magnetic fields",
    "force on a current-carrying conductor",
    L`F = BIl\sin\theta`,
    [
      ["F", "force", "N"],
      ["B", "magnetic flux density", "T"],
      ["I", "current", "A"],
      ["l", "length in the field", "m"],
      ["θ", "angle between B and current", "°"],
    ],
    "A wire in a magnetic field. Direction by Fleming's left-hand rule.",
  ),
  p(
    "Magnetic fields",
    "force on a moving charge",
    L`F = Bqv\sin\theta`,
    [
      ["F", "force", "N"],
      ["B", "flux density", "T"],
      ["q", "charge", "C"],
      ["v", "speed", "m s⁻¹"],
    ],
    "Charged particles in a magnetic field. The force is perpendicular to the velocity, so the path is circular.",
  ),
  p(
    "Magnetic fields",
    "radius in a magnetic field",
    L`r = \dfrac{p}{Bq} = \dfrac{mv}{Bq}`,
    [
      ["r", "orbit radius", "m"],
      ["p", "momentum", "kg m s⁻¹"],
      ["B", "flux density", "T"],
      ["q", "charge", "C"],
    ],
    "Cyclotrons, mass spectrometers and particle tracks.",
  ),
  p(
    "Magnetic fields",
    "magnetic flux",
    L`\Phi = BA`,
    [
      ["Φ", "magnetic flux", "Wb"],
      ["B", "flux density", "T"],
      ["A", "area perpendicular to B", "m²"],
    ],
    "Flux through a coil. With a coil of N turns, flux linkage is NΦ.",
  ),
  p(
    "Magnetic fields",
    "faraday's and lenz's law",
    L`\varepsilon = -N\dfrac{\Delta\Phi}{\Delta t}`,
    [
      ["ε", "induced e.m.f.", "V"],
      ["N", "number of turns"],
      ["ΔΦ/Δt", "rate of change of flux", "Wb s⁻¹"],
    ],
    "Induced e.m.f. The minus sign (Lenz) means it opposes the change.",
    ["electromagnetic induction", "faraday's law", "lenz's law"],
  ),
  p(
    "Magnetic fields",
    "transformer equation",
    L`\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}`,
    [
      ["V_s, V_p", "secondary and primary voltage", "V"],
      ["N_s, N_p", "secondary and primary turns"],
    ],
    "Ideal transformer. Also V_pI_p = V_sI_s for 100% efficiency.",
  ),

  // Thermal physics
  p(
    "Thermal physics",
    "specific heat capacity",
    L`Q = mc\Delta T`,
    [
      ["Q", "energy transferred", "J"],
      ["m", "mass", "kg"],
      ["c", "specific heat capacity", "J kg⁻¹ K⁻¹"],
      ["ΔT", "temperature change", "K or °C"],
    ],
    "Heating or cooling with no change of state.",
  ),
  p(
    "Thermal physics",
    "specific latent heat",
    L`Q = mL`,
    [
      ["Q", "energy transferred", "J"],
      ["m", "mass", "kg"],
      ["L", "specific latent heat", "J kg⁻¹"],
    ],
    "Melting, boiling and condensing, where temperature stays constant.",
  ),
  p(
    "Thermal physics",
    "ideal gas equation (moles)",
    L`pV = nRT`,
    [
      ["p", "pressure", "Pa"],
      ["V", "volume", "m³"],
      ["n", "amount of gas", "mol"],
      ["R", "molar gas constant", "J mol⁻¹ K⁻¹"],
      ["T", "temperature", "K"],
    ],
    "A gas where the amount is given in moles. T must be in kelvin.",
  ),
  p(
    "Thermal physics",
    "ideal gas equation (molecules)",
    L`pV = NkT`,
    [
      ["N", "number of molecules"],
      ["k", "Boltzmann constant", "J K⁻¹"],
      ["T", "temperature", "K"],
    ],
    "A gas where the number of molecules is given.",
  ),
  p(
    "Thermal physics",
    "kinetic theory of gases",
    L`pV = \tfrac{1}{3}Nm\langle c^2\rangle`,
    [
      ["N", "number of molecules"],
      ["m", "mass of one molecule", "kg"],
      ["⟨c²⟩", "mean square speed", "m² s⁻²"],
    ],
    "Linking the macroscopic pressure to the motion of molecules.",
  ),
  p(
    "Thermal physics",
    "mean kinetic energy of a molecule",
    L`\tfrac{1}{2}m\langle c^2\rangle = \tfrac{3}{2}kT`,
    [
      ["m", "mass of one molecule", "kg"],
      ["k", "Boltzmann constant", "J K⁻¹"],
      ["T", "temperature", "K"],
    ],
    "Average translational energy of a molecule in an ideal gas.",
  ),

  // Nuclear & quantum
  p(
    "Nuclear",
    "activity",
    L`A = \lambda N`,
    [
      ["A", "activity", "Bq"],
      ["λ", "decay constant", "s⁻¹"],
      ["N", "number of undecayed nuclei"],
    ],
    "Decays per second of a radioactive sample.",
  ),
  p(
    "Nuclear",
    "radioactive decay",
    L`N = N_0 e^{-\lambda t}`,
    [
      ["N", "nuclei remaining"],
      ["N₀", "initial nuclei"],
      ["λ", "decay constant", "s⁻¹"],
      ["t", "time", "s"],
    ],
    "How many nuclei are left after a time t. The same form applies to activity A.",
  ),
  p(
    "Nuclear",
    "half-life",
    L`t_{1/2} = \dfrac{\ln 2}{\lambda}`,
    [
      ["t_½", "half-life", "s"],
      ["λ", "decay constant", "s⁻¹"],
    ],
    "Converting between half-life and decay constant.",
  ),
  p(
    "Nuclear",
    "mass-energy equivalence",
    L`E = mc^2`,
    [
      ["E", "energy", "J"],
      ["m", "mass (defect)", "kg"],
      ["c", "speed of light", "m s⁻¹"],
    ],
    "Binding energy, fission, fusion and annihilation.",
    ["mass defect", "binding energy"],
  ),
  p(
    "Nuclear",
    "nuclear radius",
    L`R = r_0 A^{1/3}`,
    [
      ["R", "nuclear radius", "m"],
      ["r₀", "constant ≈ 1.2 fm"],
      ["A", "nucleon number"],
    ],
    "Nuclear density is roughly constant for all nuclei.",
  ),
  p(
    "Quantum",
    "photon energy",
    L`E = hf = \dfrac{hc}{\lambda}`,
    [
      ["E", "photon energy", "J"],
      ["h", "Planck constant", "J s"],
      ["f", "frequency", "Hz"],
      ["λ", "wavelength", "m"],
    ],
    "The energy of one photon.",
  ),
  p(
    "Quantum",
    "photoelectric effect",
    L`hf = \phi + E_{k,\max}`,
    [
      ["hf", "photon energy", "J"],
      ["φ", "work function", "J"],
      ["E_k,max", "maximum kinetic energy of electrons", "J"],
    ],
    "Photoelectrons emitted from a metal, with a threshold frequency.",
    ["einstein's photoelectric equation"],
  ),
  p(
    "Quantum",
    "de broglie wavelength",
    L`\lambda = \dfrac{h}{p} = \dfrac{h}{mv}`,
    [
      ["λ", "wavelength", "m"],
      ["h", "Planck constant", "J s"],
      ["p", "momentum", "kg m s⁻¹"],
    ],
    "Wave behaviour of particles, such as electron diffraction.",
  ),

  // Cosmology
  p(
    "Cosmology",
    "stefan-boltzmann law",
    L`L = 4\pi r^2\sigma T^4`,
    [
      ["L", "luminosity", "W"],
      ["r", "star radius", "m"],
      ["σ", "Stefan-Boltzmann constant", "W m⁻² K⁻⁴"],
      ["T", "surface temperature", "K"],
    ],
    "Power radiated by a star.",
  ),
  p(
    "Cosmology",
    "wien's law",
    L`\lambda_{\max}T = 2.898\times10^{-3}\ \text{m K}`,
    [
      ["λ_max", "peak wavelength", "m"],
      ["T", "surface temperature", "K"],
    ],
    "Finding a star's temperature from its spectrum.",
  ),
  p(
    "Cosmology",
    "inverse square law for starlight",
    L`F = \dfrac{L}{4\pi d^2}`,
    [
      ["F", "observed intensity", "W m⁻²"],
      ["L", "luminosity", "W"],
      ["d", "distance to star", "m"],
    ],
    "Finding the distance to a star of known luminosity (standard candle).",
  ),
  p(
    "Cosmology",
    "doppler redshift",
    L`z = \dfrac{\Delta\lambda}{\lambda} \approx \dfrac{v}{c}`,
    [
      ["z", "redshift"],
      ["Δλ", "change in wavelength", "m"],
      ["v", "recession speed", "m s⁻¹"],
      ["c", "speed of light", "m s⁻¹"],
    ],
    "Speed of a receding galaxy, only when v is much less than c.",
  ),
  p(
    "Cosmology",
    "hubble's law",
    L`v = H_0 d`,
    [
      ["v", "recession speed", "m s⁻¹"],
      ["H₀", "Hubble constant", "s⁻¹"],
      ["d", "distance", "m"],
    ],
    "Expansion of the universe. 1/H₀ gives an estimate of the age of the universe.",
  ),
  // Further relationships printed on the IAL list
  p(
    "Materials",
    "stokes' law",
    L`F = 6\pi\eta r v`,
    [
      ["F", "viscous drag", "N"],
      ["η", "viscosity of the fluid", "Pa s"],
      ["r", "radius of the sphere", "m"],
      ["v", "speed", "m s⁻¹"],
    ],
    "Drag on a small sphere moving slowly through a fluid, e.g. terminal velocity of a falling ball.",
  ),
  p(
    "Mechanics",
    "kinetic energy from momentum",
    L`E_k = \dfrac{p^2}{2m}`,
    [
      ["E_k", "kinetic energy", "J"],
      ["p", "momentum", "kg m s⁻¹"],
      ["m", "mass", "kg"],
    ],
    "Non-relativistic particles when momentum is known, e.g. electrons and de Broglie wavelength questions.",
  ),
  p(
    "Waves",
    "speed of a transverse wave on a string",
    L`v = \sqrt{\dfrac{T}{\mu}}`,
    [
      ["v", "wave speed", "m s⁻¹"],
      ["T", "tension", "N"],
      ["μ", "mass per unit length", "kg m⁻¹"],
    ],
    "Waves on a stretched string. Combine with v = fλ for stationary waves.",
  ),
  p(
    "Oscillations",
    "shm restoring force",
    L`F = -kx`,
    [
      ["F", "restoring force", "N"],
      ["k", "force constant", "N m⁻¹"],
      ["x", "displacement", "m"],
    ],
    "A force proportional to displacement and directed towards equilibrium gives SHM.",
    ["simple harmonic motion"],
  ),
  p(
    "Oscillations",
    "shm velocity and acceleration over time",
    L`v = -A\omega\sin\omega t,\quad a = -A\omega^2\cos\omega t`,
    [
      ["A", "amplitude", "m"],
      ["ω", "angular frequency", "rad s⁻¹"],
      ["t", "time", "s"],
    ],
    "Values of velocity and acceleration at a given time when x = A cos ωt.",
    ["simple harmonic motion"],
  ),
  p(
    "Fields",
    "gravitational field strength (definition)",
    L`g = \dfrac{F}{m}`,
    [
      ["g", "gravitational field strength", "N kg⁻¹"],
      ["F", "gravitational force", "N"],
      ["m", "mass", "kg"],
    ],
    "Force per unit mass at a point in a gravitational field.",
  ),
  p(
    "Capacitors",
    "capacitor discharge (logarithmic form)",
    L`\ln Q = \ln Q_0 - \dfrac{t}{RC}`,
    [
      ["Q", "charge", "C"],
      ["Q₀", "initial charge", "C"],
      ["R", "resistance", "Ω"],
      ["C", "capacitance", "F"],
      ["t", "time", "s"],
    ],
    "Plot ln Q (or ln I, ln V) against t: a straight line with gradient −1/RC.",
    ["capacitor discharge"],
  ),
  p(
    "Nuclear",
    "rate of radioactive decay",
    L`\dfrac{\Delta N}{\Delta t} = -\lambda N`,
    [
      ["ΔN/Δt", "rate of change of undecayed nuclei", "s⁻¹"],
      ["λ", "decay constant", "s⁻¹"],
      ["N", "number of undecayed nuclei"],
    ],
    "Decay is random: the rate at which nuclei decay is proportional to the number remaining.",
  ),
];

/* ---------------------------------------------------------------- CHEMISTRY */

const CHEMISTRY: ScienceFormula[] = [
  // Moles & stoichiometry
  c(
    "Moles",
    "amount from mass",
    L`n = \dfrac{m}{M}`,
    [
      ["n", "amount", "mol"],
      ["m", "mass", "g"],
      ["M", "molar mass", "g mol⁻¹"],
    ],
    "Converting between grams and moles.",
    ["moles from mass"],
  ),
  c(
    "Moles",
    "amount from solution",
    L`n = cV`,
    [
      ["n", "amount", "mol"],
      ["c", "concentration", "mol dm⁻³"],
      ["V", "volume", "dm³"],
    ],
    "Solutions and titrations. Convert cm³ to dm³ by dividing by 1000.",
    ["moles from concentration"],
  ),
  c(
    "Moles",
    "mass concentration",
    L`\text{conc. (g dm}^{-3}) = c \times M`,
    [
      ["c", "concentration", "mol dm⁻³"],
      ["M", "molar mass", "g mol⁻¹"],
    ],
    "Converting between g dm⁻³ and mol dm⁻³.",
  ),
  c(
    "Moles",
    "number of particles",
    L`N = nL`,
    [
      ["N", "number of particles"],
      ["n", "amount", "mol"],
      ["L", "Avogadro constant", "mol⁻¹"],
    ],
    "Counting atoms, ions or molecules.",
  ),
  c(
    "Moles",
    "molar gas volume",
    L`V = n \times 24\ \text{dm}^3\text{ mol}^{-1}`,
    [
      ["V", "gas volume", "dm³"],
      ["n", "amount", "mol"],
    ],
    "Gas volumes at room temperature and pressure (check the value in your data booklet).",
  ),
  c(
    "Moles",
    "ideal gas equation",
    L`pV = nRT`,
    [
      ["p", "pressure", "Pa"],
      ["V", "volume", "m³"],
      ["n", "amount", "mol"],
      ["R", "gas constant", "J mol⁻¹ K⁻¹"],
      ["T", "temperature", "K"],
    ],
    "Gases at any conditions. Convert to Pa, m³ and K first.",
    ["ideal gas law"],
  ),
  c(
    "Moles",
    "percentage yield",
    L`\text{yield}\ (\%) = \dfrac{\text{actual yield}}{\text{theoretical yield}} \times 100`,
    [
      ["actual yield", "mass or moles obtained"],
      ["theoretical yield", "maximum possible"],
    ],
    "How efficient a preparation was.",
  ),
  c(
    "Moles",
    "atom economy",
    L`\text{atom economy} = \dfrac{M_r\text{ of desired product}}{\sum M_r\text{ of all products}} \times 100`,
    [["M_r", "relative formula mass"]],
    "How much of the reactants ends up as the desired product (green chemistry).",
  ),
  c(
    "Moles",
    "titration ratio",
    L`\dfrac{c_1V_1}{n_1} = \dfrac{c_2V_2}{n_2}`,
    [
      ["c", "concentration", "mol dm⁻³"],
      ["V", "volume (same unit on both sides)"],
      ["n", "stoichiometric coefficient"],
    ],
    "Titration calculations when the equation ratio is not 1:1.",
  ),
  c(
    "Moles",
    "percentage error",
    L`\text{percentage error} = \dfrac{\text{uncertainty}}{\text{measurement}} \times 100`,
    [
      ["uncertainty", "± in the measuring instrument"],
      ["measurement", "the reading taken"],
    ],
    "Judging which measurement limits an experiment's accuracy.",
  ),

  // Energetics
  c(
    "Energetics",
    "heat energy change",
    L`q = mc\Delta T`,
    [
      ["q", "heat energy", "J"],
      ["m", "mass of solution", "g"],
      ["c", "specific heat capacity (4.18)", "J g⁻¹ K⁻¹"],
      ["ΔT", "temperature change", "K"],
    ],
    "Calorimetry experiments. Divide by moles for ΔH.",
  ),
  c(
    "Energetics",
    "enthalpy change from calorimetry",
    L`\Delta H = -\dfrac{q}{n}`,
    [
      ["ΔH", "enthalpy change", "J mol⁻¹"],
      ["q", "heat energy", "J"],
      ["n", "moles of limiting reactant", "mol"],
    ],
    "Convert q to kJ. Sign: negative for exothermic (temperature rises).",
    ["enthalpy of combustion", "enthalpy of neutralisation"],
  ),
  c(
    "Energetics",
    "hess's law",
    L`\Delta H_r = \sum \Delta H_f(\text{products}) - \sum \Delta H_f(\text{reactants})`,
    [["ΔH_f", "standard enthalpy of formation", "kJ mol⁻¹"]],
    "Reaction enthalpies from formation data. For combustion data: reactants minus products.",
    ["enthalpy cycle"],
  ),
  c(
    "Energetics",
    "bond enthalpy",
    L`\Delta H = \sum(\text{bonds broken}) - \sum(\text{bonds formed})`,
    [["bond enthalpies", "mean values", "kJ mol⁻¹"]],
    "Estimating ΔH for gas-phase reactions. Results are approximate because of mean bond enthalpies.",
  ),
  c(
    "Energetics",
    "entropy change of a system",
    L`\Delta S_{\text{sys}} = \sum S(\text{products}) - \sum S(\text{reactants})`,
    [["S", "standard molar entropy", "J K⁻¹ mol⁻¹"]],
    "More disorder (gas > liquid > solid) means a positive ΔS.",
  ),
  c(
    "Energetics",
    "entropy change of surroundings",
    L`\Delta S_{\text{surr}} = -\dfrac{\Delta H}{T}`,
    [
      ["ΔH", "enthalpy change (convert to J mol⁻¹)"],
      ["T", "temperature", "K"],
    ],
    "Surroundings gain entropy if the reaction is exothermic.",
  ),
  c(
    "Energetics",
    "total entropy change",
    L`\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}}`,
    [["ΔS_total", "total entropy change", "J K⁻¹ mol⁻¹"]],
    "A reaction is feasible if the total is greater than or equal to zero.",
  ),
  c(
    "Energetics",
    "gibbs free energy",
    L`\Delta G = \Delta H - T\Delta S`,
    [
      ["ΔG", "Gibbs free energy change", "J mol⁻¹"],
      ["ΔH", "enthalpy change", "J mol⁻¹"],
      ["T", "temperature", "K"],
      ["ΔS", "entropy change of system", "J K⁻¹ mol⁻¹"],
    ],
    "Feasibility at a given temperature (feasible when ΔG ≤ 0). Keep ΔH and ΔS in matching units.",
    ["free energy"],
  ),

  // Kinetics
  c(
    "Kinetics",
    "rate equation",
    L`\text{rate} = k[A]^m[B]^n`,
    [
      ["k", "rate constant"],
      ["[A], [B]", "concentrations", "mol dm⁻³"],
      ["m, n", "orders of reaction (from experiments)"],
    ],
    "Orders come only from experimental data, never from the equation.",
  ),
  c(
    "Kinetics",
    "first-order half-life",
    L`t_{1/2} = \dfrac{\ln 2}{k}`,
    [
      ["t_½", "half-life", "s"],
      ["k", "rate constant", "s⁻¹"],
    ],
    "First-order reactions have a constant half-life.",
  ),
  c(
    "Kinetics",
    "arrhenius equation",
    L`k = Ae^{-E_a/RT}`,
    [
      ["k", "rate constant"],
      ["A", "pre-exponential factor"],
      ["E_a", "activation energy", "J mol⁻¹"],
      ["R", "gas constant", "J mol⁻¹ K⁻¹"],
      ["T", "temperature", "K"],
    ],
    "How the rate constant changes with temperature.",
  ),
  c(
    "Kinetics",
    "arrhenius equation (logarithmic form)",
    L`\ln k = -\dfrac{E_a}{R}\cdot\dfrac{1}{T} + \ln A`,
    [
      ["gradient", "−E_a / R"],
      ["intercept", "ln A"],
    ],
    "Plot ln k against 1/T to find the activation energy from the gradient.",
  ),

  // Equilibria
  c(
    "Equilibria",
    "equilibrium constant (concentrations)",
    L`K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}`,
    [
      ["[ ]", "equilibrium concentrations", "mol dm⁻³"],
      ["a, b, c, d", "stoichiometric coefficients"],
    ],
    "Homogeneous equilibria. Leave out pure solids and liquids. The units depend on the powers.",
  ),
  c(
    "Equilibria",
    "equilibrium constant (pressures)",
    L`K_p = \dfrac{p_C^{\,c}\,p_D^{\,d}}{p_A^{\,a}\,p_B^{\,b}}`,
    [["p", "equilibrium partial pressures", "Pa or atm"]],
    "Gaseous equilibria.",
  ),
  c(
    "Equilibria",
    "partial pressure",
    L`p_A = x_A \times P_{\text{total}}`,
    [
      ["p_A", "partial pressure of A"],
      ["x_A", "mole fraction of A"],
      ["P_total", "total pressure"],
    ],
    "Finding partial pressures for Kp. Mole fraction is moles of A divided by total moles.",
  ),
  c(
    "Equilibria",
    "relationship between ΔG and K",
    L`\Delta G = -RT\ln K`,
    [
      ["R", "gas constant", "J mol⁻¹ K⁻¹"],
      ["T", "temperature", "K"],
      ["K", "equilibrium constant"],
    ],
    "Linking thermodynamic feasibility to the position of equilibrium.",
  ),

  // Acids & bases
  c(
    "Acids and bases",
    "ph",
    L`\text{pH} = -\log_{10}[\text{H}^+]`,
    [["[H⁺]", "hydrogen ion concentration", "mol dm⁻³"]],
    "Converting between concentration and pH. [H⁺] = 10⁻ᵖᴴ.",
  ),
  c(
    "Acids and bases",
    "ionic product of water",
    L`K_w = [\text{H}^+][\text{OH}^-]`,
    [["K_w", "ionic product of water (1.00 × 10⁻¹⁴ at 298 K)"]],
    "Strong bases (find [H⁺] from [OH⁻]) and the pH of water at different temperatures.",
  ),
  c(
    "Acids and bases",
    "acid dissociation constant",
    L`K_a = \dfrac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}`,
    [["K_a", "acid dissociation constant", "mol dm⁻³"]],
    "Weak acids.",
  ),
  c(
    "Acids and bases",
    "pka",
    L`\text{p}K_a = -\log_{10}K_a`,
    [["pK_a", "acid strength on a log scale"]],
    "Comparing acid strengths. A smaller pKa means a stronger acid.",
  ),
  c(
    "Acids and bases",
    "ph of a weak acid",
    L`[\text{H}^+] = \sqrt{K_a\,[\text{HA}]}`,
    [["[HA]", "acid concentration", "mol dm⁻³"]],
    "Weak acid, assuming [H⁺] = [A⁻] and little dissociation.",
  ),
  c(
    "Acids and bases",
    "ph of a buffer",
    L`[\text{H}^+] = K_a\dfrac{[\text{HA}]}{[\text{A}^-]}`,
    [
      ["[HA]", "weak acid", "mol dm⁻³"],
      ["[A⁻]", "conjugate base (salt)", "mol dm⁻³"],
    ],
    "Buffer solutions. Equivalent to pH = pKa + log([A⁻]/[HA]).",
    ["buffer calculation", "henderson-hasselbalch"],
  ),

  // Electrochemistry & lattice
  c(
    "Electrochemistry",
    "standard cell potential",
    L`E^\circ_{\text{cell}} = E^\circ_{\text{positive}} - E^\circ_{\text{negative}}`,
    [["E°", "standard electrode potential", "V"]],
    "Cell e.m.f. (positive electrode = the more positive E°). A positive result means the reaction is feasible.",
    ["electrode potential"],
  ),
  c(
    "Lattice energy",
    "born-haber cycle",
    L`\Delta H_{\text{f}} = \Delta H_{\text{at}} + \Delta H_{\text{IE}} + \Delta H_{\text{EA}} + \Delta H_{\text{lattice}}`,
    [
      ["ΔH_f", "enthalpy of formation"],
      ["ΔH_at", "enthalpies of atomisation"],
      ["ΔH_IE", "ionisation energies"],
      ["ΔH_EA", "electron affinities"],
      ["ΔH_lattice", "lattice enthalpy of formation (negative)"],
    ],
    "Finding lattice energy by Hess's law. Include every step for the stoichiometry of the compound.",
    ["lattice energy"],
  ),
  c(
    "Lattice energy",
    "enthalpy of solution",
    L`\Delta H_{\text{sol}} = \Delta H_{\text{lattice dissociation}} + \sum \Delta H_{\text{hydration}}`,
    [["ΔH_hyd", "enthalpies of hydration of the ions", "kJ mol⁻¹"]],
    "Dissolving ionic solids: breaking the lattice, then hydrating the ions.",
  ),

  // Organic / practical
  c(
    "Practical",
    "rf value",
    L`R_f = \dfrac{\text{distance moved by spot}}{\text{distance moved by solvent}}`,
    [["R_f", "retardation factor (between 0 and 1)"]],
    "Identifying substances by paper or thin-layer chromatography.",
  ),
  c(
    "Practical",
    "empirical formula from masses",
    L`\text{moles} = \dfrac{\text{mass}}{A_r} \;\rightarrow\; \text{divide by smallest}`,
    [["A_r", "relative atomic mass"]],
    "Finding the simplest whole-number ratio of atoms from mass or percentage composition.",
  ),
];

/* ------------------------------------------------------------------ BIOLOGY */

const BIOLOGY: ScienceFormula[] = [
  // Microscopy & cells
  b(
    "Cells",
    "magnification",
    L`\text{magnification} = \dfrac{\text{image size}}{\text{actual size}}`,
    [
      ["image size", "measured on the drawing or micrograph"],
      ["actual size", "real size of the specimen (same units)"],
    ],
    "Microscope images, drawings and micrographs. Convert mm to µm (× 1000) first.",
    ["magnification calculation", "image size"],
  ),
  b(
    "Cells",
    "surface area to volume ratio",
    L`\text{SA:V} = \dfrac{\text{surface area}}{\text{volume}}`,
    [
      ["surface area", "e.g. 6l² for a cube"],
      ["volume", "e.g. l³ for a cube"],
    ],
    "Why large organisms need exchange surfaces and transport systems. Ratio falls as size increases.",
    ["sa:v ratio"],
  ),
  b(
    "Cells",
    "mitotic index",
    L`\text{mitotic index} = \dfrac{\text{cells in mitosis}}{\text{total cells counted}}`,
    [
      ["cells in mitosis", "count"],
      ["total cells", "count"],
    ],
    "How actively tissue is dividing, e.g. root tip squashes and cancer tissue.",
  ),
  b(
    "Cells",
    "dilution",
    L`C_1V_1 = C_2V_2`,
    [
      ["C", "concentration"],
      ["V", "volume"],
    ],
    "Making a dilution series or working out a diluted concentration.",
  ),

  // Transport & exchange
  b(
    "Transport",
    "rate of diffusion (fick's law)",
    L`\text{rate} \propto \dfrac{\text{surface area} \times \text{concentration difference}}{\text{diffusion distance}}`,
    [
      ["surface area", "of the exchange surface"],
      ["concentration difference", "gradient"],
      ["diffusion distance", "thickness of the membrane"],
    ],
    "Explaining adaptations of exchange surfaces such as alveoli, villi and gills.",
    ["fick's law"],
  ),
  b(
    "Transport",
    "water potential",
    L`\psi = \psi_s + \psi_p`,
    [
      ["ψ", "water potential", "kPa"],
      ["ψ_s", "solute potential (always negative)", "kPa"],
      ["ψ_p", "pressure potential", "kPa"],
    ],
    "Water moves from higher (less negative) to lower (more negative) water potential.",
  ),
  b(
    "Transport",
    "percentage change in mass",
    L`\text{percentage change} = \dfrac{\text{final} - \text{initial}}{\text{initial}} \times 100`,
    [["initial, final", "mass or length (same units)"]],
    "Osmosis in potato or tissue cylinders. Find the solution where change = 0 to estimate the tissue's water potential.",
    ["percentage change", "osmosis practical"],
  ),
  b(
    "Transport",
    "cardiac output",
    L`\text{cardiac output} = \text{stroke volume} \times \text{heart rate}`,
    [
      ["cardiac output", "volume of blood pumped per minute", "cm³ min⁻¹"],
      ["stroke volume", "volume per beat", "cm³"],
      ["heart rate", "beats per minute", "min⁻¹"],
    ],
    "Heart function, such as exercise or training effects.",
  ),
  b(
    "Transport",
    "rate of reaction or process",
    L`\text{rate} = \dfrac{1}{t}`,
    [["t", "time taken", "s"]],
    "Enzyme practicals, such as time for a colour change. Alternatively, rate = change ÷ time.",
  ),
  b(
    "Transport",
    "temperature coefficient",
    L`Q_{10} = \dfrac{R_2}{R_1}`,
    [
      ["R₂", "rate at temperature T + 10 °C"],
      ["R₁", "rate at temperature T"],
    ],
    "How much the rate of a reaction changes for a 10 °C rise.",
  ),

  // Respiration & energy
  b(
    "Respiration",
    "respiratory quotient",
    L`\text{RQ} = \dfrac{\text{CO}_2\text{ produced}}{\text{O}_2\text{ consumed}}`,
    [["CO₂, O₂", "volumes per unit time"]],
    "Identifying the respiratory substrate. About 1.0 for carbohydrate, about 0.7 for lipid and about 0.9 for protein.",
  ),
  b(
    "Ecology",
    "net primary production",
    L`\text{NPP} = \text{GPP} - R`,
    [
      ["GPP", "gross primary production", "kJ m⁻² year⁻¹"],
      ["R", "energy lost in respiration", "kJ m⁻² year⁻¹"],
    ],
    "Energy available to consumers in an ecosystem.",
    ["npp", "gpp"],
  ),
  b(
    "Ecology",
    "efficiency of energy transfer",
    L`\text{efficiency} = \dfrac{\text{energy transferred to next trophic level}}{\text{energy available at previous level}} \times 100`,
    [["energy", "kJ or kJ m⁻² year⁻¹"]],
    "Food chains and pyramids of energy.",
    ["trophic efficiency"],
  ),
  b(
    "Ecology",
    "lincoln index (mark-release-recapture)",
    L`N = \dfrac{n_1 \times n_2}{m}`,
    [
      ["N", "estimated population size"],
      ["n₁", "number marked and released"],
      ["n₂", "total caught in second sample"],
      ["m", "marked individuals recaptured"],
    ],
    "Estimating the size of a mobile animal population. Pearson's IAL Biology maths guide says this is not on the specification and includes it only for completeness.",
    ["mark release recapture"],
  ),
  b(
    "Ecology",
    "index of diversity",
    L`D = \dfrac{N(N-1)}{\sum n(n-1)}`,
    [
      ["D", "index of diversity"],
      ["N", "total number of organisms"],
      ["n", "number of individuals of each species"],
    ],
    "Biodiversity of a habitat. A higher value means greater diversity. This is the form in Pearson's IAL Biology maths guide.",
    ["simpson's index", "simpson's diversity index"],
  ),
  b(
    "Ecology",
    "percentage cover",
    L`\text{percentage cover} = \dfrac{\text{squares covered}}{\text{total squares}} \times 100`,
    [["squares", "in a quadrat or grid"]],
    "Sampling plants in a quadrat.",
  ),

  // Genetics & evolution
  b(
    "Genetics",
    "hardy-weinberg: allele frequencies",
    L`p + q = 1`,
    [
      ["p", "frequency of dominant allele"],
      ["q", "frequency of recessive allele"],
    ],
    "Allele frequencies in a population, with two alleles.",
  ),
  b(
    "Genetics",
    "hardy-weinberg: genotype frequencies",
    L`p^2 + 2pq + q^2 = 1`,
    [
      ["p²", "homozygous dominant"],
      ["2pq", "heterozygous"],
      ["q²", "homozygous recessive"],
    ],
    "Genotype frequencies in a population. Start from q² (the recessive phenotype), then take √ to find q.",
    ["hardy weinberg equation", "hardy-weinberg"],
  ),
  b(
    "Genetics",
    "chi-squared test",
    L`\chi^2 = \sum \dfrac{(O - E)^2}{E}`,
    [
      ["O", "observed frequency"],
      ["E", "expected frequency"],
      ["df", "degrees of freedom = categories − 1"],
    ],
    "Categorical data, such as testing a genetic ratio. Compare with the critical value at p = 0.05.",
    ["chi squared", "χ²"],
  ),

  // Statistics
  b(
    "Statistics",
    "mean",
    L`\bar{x} = \dfrac{\sum x}{n}`,
    [
      ["x̄", "mean"],
      ["Σx", "sum of the values"],
      ["n", "number of values"],
    ],
    "The average of a data set.",
  ),
  b(
    "Statistics",
    "standard deviation",
    L`s = \sqrt{\dfrac{\sum x^2 - \dfrac{(\sum x)^2}{n}}{n-1}}`,
    [
      ["s", "sample standard deviation"],
      ["x", "each value"],
      ["n", "sample size"],
    ],
    "Spread of data around the mean. Overlapping ±1 SD suggests no clear difference. Same value as √(Σ(x − x̄)² / (n − 1)).",
  ),
  b(
    "Statistics",
    "standard error",
    L`SE = \dfrac{s}{\sqrt{n}}`,
    [
      ["s", "standard deviation"],
      ["n", "sample size"],
    ],
    "How precisely the sample mean estimates the true mean.",
  ),
  b(
    "Statistics",
    "student's t-test",
    L`t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}`,
    [
      ["x̄", "sample means"],
      ["s", "standard deviations"],
      ["n", "sample sizes"],
    ],
    "Testing whether the means of two groups differ significantly (continuous data).",
    ["t-test", "t test"],
  ),
  b(
    "Statistics",
    "spearman's rank correlation",
    L`r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}`,
    [
      ["r_s", "correlation coefficient (−1 to +1)"],
      ["d", "difference between paired ranks"],
      ["n", "number of pairs"],
    ],
    "Testing for a correlation between two variables, such as species abundance against an abiotic factor.",
    ["spearman rank", "spearman's rank"],
  ),
];

/* ------------------------------------------------------------------- EXPORT */

/**
 * Not printed on the Pearson IAL Physics "List of data, formulae and relationships"
 * (checked against the 2018-spec paper booklet), so these must be learned.
 */
const PHYSICS_NOT_ON_SHEET = new Set([
  "pressure",
  "conservation of momentum",
  "emf and internal resistance",
  "potential divider",
  "young's double slit",
  "stationary wave on a string",
  "shm maximum speed",
  "shm speed at displacement x",
  "orbital speed",
  "kepler's third law",
  "capacitor charging",
  "time constant",
  "magnetic flux",
  "transformer equation",
  "ideal gas equation (moles)",
  "nuclear radius",
  "shm displacement",
  "shm defining equation",
]);
/** Biology formulas Pearson says are provided in the exam (IAL Biology maths guide). */
const BIOLOGY_ON_SHEET = ["chi", "t-test", "t test", "spearman", "standard deviation"];

const withSheetFlag = (f: ScienceFormula): ScienceFormula => {
  const n = f.name.toLowerCase();
  if (f.subject === "chemistry") return { ...f, onSheet: false };
  if (f.subject === "physics") return { ...f, onSheet: !PHYSICS_NOT_ON_SHEET.has(n) };
  return { ...f, onSheet: BIOLOGY_ON_SHEET.some((k) => n.includes(k)) };
};

export const SCIENCE_FORMULAS: readonly ScienceFormula[] = [
  ...PHYSICS,
  ...CHEMISTRY,
  ...BIOLOGY,
].map(withSheetFlag);

export const SUBJECT_LABELS: Record<Subject, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
};

/** Canonical form of a formula name so "Cosine Rule." and "cosine rule" match. */
export const normaliseFormulaName = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9²χ' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const formulasBySubject = (subject: Subject): ScienceFormula[] =>
  SCIENCE_FORMULAS.filter((f) => f.subject === subject);

export const topicsFor = (subject: Subject): string[] => [
  ...new Set(formulasBySubject(subject).map((f) => f.topic)),
];

/**
 * Formulas matching a tag from Exam Clarity (e.g. "suvat equations", "chain rule").
 * Matches the formula name or any alias, ignoring case and punctuation.
 */
export const findFormulas = (tag: string, subject?: Subject): ScienceFormula[] => {
  const want = normaliseFormulaName(tag);
  if (!want) return [];
  return SCIENCE_FORMULAS.filter((f) => {
    if (subject && f.subject !== subject) return false;
    const names = [f.name, ...(f.aliases ?? [])].map(normaliseFormulaName);
    return names.some((n) => n === want || n.startsWith(want) || want.startsWith(n));
  });
};
