/*
 * Shared data for the Town of Banff Climate Action Plan concept mock-ups.
 * Values tagged src:"roadmap" come from the 2019 Renewable Energy Transition Roadmap (Dec 2019).
 * Values tagged illustrative are placeholders for the 2027 update and must not be cited.
 */
window.BANFF = (function () {
  const SRC = {
    p8: "Roadmap 2019, 'Banff's Energy and Emissions by the Numbers' (p. viii)",
    p9: "Roadmap 2019, 'Emissions Reductions by Roadmap Action' (p. ix)",
    app2: "Roadmap 2019, Appendix 2 – Energy and Emissions Summary (pp. 102–103)",
    fig17: "Approximated from Roadmap 2019, Figure 17 (BAU total emissions)",
    fig51: "Roadmap 2019, Figure 51 – Marginal abatement cost curve (p. 63)",
    tab10: "Roadmap 2019, Table 10 – Summary financial metrics (p. 59)",
    tab3: "Roadmap 2019, Table 3 – Key modelling assumptions (p. 11)",
    app1: "Roadmap 2019, Appendix 1 – Implementation Blueprint",
    rfp: "RFP AB-2026-07559, Section 1.1",
  };

  const targets = {
    baseline: 425080,
    y2030: { year: 2030, pct: 0.30 },
    y2050: { year: 2050, pct: 0.80 },
    note: "Targets per Environmental Master Plan (2019) as stated on banff.ca, relative to 2016. The Roadmap Executive Summary refers to 2005 levels; 2016 is used as the proxy baseline (Roadmap p. 7).",
  };

  // tCO2e, Appendix 2
  const sectors = [
    { key: "visitorTransport", name: "Visitor transportation", y2016: 217563, bau2050: 150664, rm2050: 26100, color: "#802c33" },
    { key: "commercial", name: "Commercial buildings", y2016: 104412, bau2050: 60104, rm2050: 19408, color: "#b14637" },
    { key: "residential", name: "Residential buildings", y2016: 36244, bau2050: 26882, rm2050: 11324, color: "#8b8e69" },
    { key: "localTransport", name: "Local transportation", y2016: 28689, bau2050: 22381, rm2050: 4382, color: "#c9a227" },
    { key: "waste", name: "Waste", y2016: 16073, bau2050: 16821, rm2050: 4876, color: "#66665d" },
    { key: "institutional", name: "Institutional buildings", y2016: 10430, bau2050: 6004, rm2050: 1939, color: "#12639d" },
    { key: "fugitive", name: "Fugitive (natural gas system)", y2016: 7070, bau2050: 6658, rm2050: 2044, color: "#a9a9a9" },
    { key: "municipal", name: "Municipal buildings", y2016: 4598, bau2050: 2647, rm2050: 855, color: "#76881d" },
    { key: "cogen", name: "Local fossil energy production", y2016: 0, bau2050: 0, rm2050: 956, color: "#443f3b" },
  ];

  // tCO2e 2016 by fuel, Appendix 2
  const fuels2016 = [
    { name: "Visitor gasoline", value: 205960, color: "#802c33" },
    { name: "Local electricity", value: 92126, color: "#12639d" },
    { name: "Natural gas", value: 58687, color: "#443f3b" },
    { name: "Waste", value: 16073, color: "#66665d" },
    { name: "Local diesel", value: 15540, color: "#c9a227" },
    { name: "Local gasoline", value: 13512, color: "#b14637" },
    { name: "Visitor diesel", value: 11222, color: "#e3a857" },
    { name: "Fugitive", value: 7070, color: "#a9a9a9" },
    { name: "Propane", value: 3854, color: "#8b8e69" },
    { name: "Visitor electricity", value: 884, color: "#0098f7" },
    { name: "Fuel oil", value: 153, color: "#76881d" },
  ];

  // ktCO2e BAU trajectory, approximated from Figure 17 (425 -> 292).
  const bauPoints = [
    [2016, 425], [2018, 420], [2020, 408], [2022, 392], [2024, 375], [2026, 357],
    [2028, 340], [2030, 323], [2032, 314], [2035, 308], [2040, 301], [2045, 296], [2050, 292],
  ];

  // Electricity share of BAU emissions (kt) for the grid sensitivity; endpoints from Appendix 2,
  // shape follows the grid factor assumption (942 -> 327 g/kWh by 2031, flat after).
  const bauElecPoints = [[2016, 93.0], [2031, 39.0], [2050, 42.6]];

  const categories = {
    A: { name: "Energy efficient buildings", color: "#8b8e69" },
    B: { name: "Local low-carbon energy", color: "#c9a227" },
    C: { name: "Importing renewable energy", color: "#12639d" },
    D: { name: "Low-carbon transportation", color: "#802c33" },
  };

  // RFP Section 2.2 classes. Assignment below is a PRELIMINARY, ILLUSTRATIVE judgement for discussion.
  const classes = {
    external: { name: "Will occur regardless of local action", short: "Regardless of local action", color: "#a9a9a9" },
    essential: { name: "Local action absolutely necessary", short: "Essential local action", color: "#802c33" },
    choice: { name: "Local action can be weighed / prioritized", short: "Community choice", color: "#76881d" },
  };

  // v = ktCO2e removed in 2050, cum = ktCO2e removed 2020-2050 (p. ix); mac = $/tCO2e (Fig. 51)
  const actions = [
    { id: "1", name: "New home efficiency", cat: "A", cls: "external", v: 0.56, cum: 8.16, mac: -151, assume: "All new homes Passive House compliant from 2030" },
    { id: "2", name: "New non-residential building efficiency", cat: "A", cls: "external", v: 0.25, cum: 8.59, mac: -237, assume: "All new commercial buildings Passive House compliant from 2030" },
    { id: "3", name: "Residential retrofits", cat: "A", cls: "essential", v: 8.01, cum: 88.72, mac: -94, assume: "90% of dwellings achieve 50% thermal and electrical savings by 2050" },
    { id: "4", name: "Non-residential building retrofits", cat: "A", cls: "essential", v: 19.04, cum: 213.96, mac: -245, assume: "90% of commercial buildings achieve 50% savings by 2050" },
    { id: "5", name: "Municipal building retrofits", cat: "A", cls: "essential", v: 2.59, cum: 67.89, mac: -132, assume: "100% of municipal buildings achieve 50% savings by 2030" },
    { id: "6", name: "Recommissioning", cat: "A", cls: "choice", v: 2.43, cum: 47.11, mac: -66, assume: "All major buildings recommissioned every 5 years" },
    { id: "7-8", name: "Biogas and wood waste cogeneration", cat: "B", cls: "choice", v: 11.52, cum: 340.98, mac: -1, assume: "150 kW wood boiler (2020); 220 kW biogas cogeneration at WWTP (2026)" },
    { id: "9-12", name: "Gas cogeneration / district energy", cat: "B", cls: "choice", v: 16.43, cum: 467.72, mac: -350, assume: "Fenlands, downtown core, Banff Centre, Banff Springs (6.17 MW total)" },
    { id: "13a", name: "Residential solar PV", cat: "B", cls: "choice", v: 0.48, cum: 8.67, mac: -260, assume: "1.45 MW by 2050" },
    { id: "13b", name: "Commercial solar PV", cat: "B", cls: "choice", v: 3.79, cum: 68.08, mac: -327, assume: "11.5 MW by 2050" },
    { id: "13c-14", name: "Parking lot and facilities solar PV", cat: "B", cls: "choice", v: 3.19, cum: 124.78, mac: -191, assume: "9.6 MW canopies + 120 kW at WWTP" },
    { id: "15", name: "Micro wind", cat: "B", cls: "choice", v: 0.52, cum: 19.16, mac: -195, assume: "5 kW turbine at WWTP" },
    { id: "16", name: "WWTP heat recovery", cat: "B", cls: "choice", v: 0.20, cum: 6.25, mac: 6, assume: "90 kW effluent heat pump, 3,500 GJ" },
    { id: "17a", name: "Home heat pumps", cat: "B", cls: "choice", v: 0.75, cum: 9.23, mac: 582, assume: "55% of homes by 2050" },
    { id: "17b", name: "Non-residential heat pumps", cat: "B", cls: "essential", v: 11.41, cum: 173.20, mac: 216, assume: "75% of commercial buildings (unless on district heat)" },
    { id: "18-19", name: "Renewable electricity storage and procurement", cat: "C", cls: "essential", v: 15.89, cum: 362.32, mac: 88, assume: "Renewable share of electricity 35% by 2035, 50% by 2050; 1.7 MW storage" },
    { id: "20", name: "RNG procurement", cat: "C", cls: "external", v: 9.99, cum: 193.42, mac: 10, assume: "RNG share of gas 5% (2030), 10% (2040), 20% (2050)" },
    { id: "21-23", name: "Enhanced transit (local, regional, intercity)", cat: "D", cls: "essential", v: 27.92, cum: 480.10, mac: -236, assume: "In-town transit share 20% by 2030; Calgary–Banff electric coach" },
    { id: "24", name: "Electrify transit", cat: "D", cls: "choice", v: 0.00, cum: 1.02, mac: 128, assume: "Roam fleet 100% electric by 2030" },
    { id: "25", name: "Electrify Town fleet", cat: "D", cls: "choice", v: 0.00, cum: 0.06, mac: -992, assume: "Municipal fleet 100% electric by 2030" },
    { id: "26a", name: "Electrify local vehicles", cat: "D", cls: "choice", v: 4.24, cum: 78.36, mac: -248, assume: "100% of local new vehicle sales EV by 2030" },
    { id: "26b", name: "Electrify visitor vehicles", cat: "D", cls: "external", v: 64.31, cum: 1303.74, mac: -221, assume: "100% of visitor new vehicle sales EV by 2040" },
    { id: "27", name: "Electrify commercial vehicles", cat: "D", cls: "external", v: 7.83, cum: 160.51, mac: -901, assume: "100% of new commercial vehicles electric by 2030" },
    { id: "28", name: "Create a carshare", cat: "D", cls: "choice", v: 1.25, cum: 22.75, mac: -126, assume: "Car ownership and vehicle mode share down 5% by 2025" },
    { id: "29", name: "Congestion charge / car-free zones", cat: "D", cls: "choice", v: 5.33, cum: 196.70, mac: -220, assume: "Shift 30% of day visitors to transit/active modes" },
    { id: "30", name: "Cycling & walking programs", cat: "D", cls: "choice", v: 2.35, cum: 72.00, mac: 54, assume: "Cycling 15%, walking 50% mode share by 2030" },
  ];

  const finance = {
    // 2016 $, Table 10
    rows: [
      { name: "Incremental capital costs", cum: -327760000, npv: -221100000 },
      { name: "Net O&M savings", cum: 241633000, npv: 139258000 },
      { name: "Net energy cost savings", cum: 113535000, npv: 50305000 },
      { name: "Carbon price credits", cum: 425874000, npv: 228109000, carbon: true },
    ],
    carbonNote: "$30/t in 2020, $50/t in 2022, rising to $115/t in 2050 (Roadmap assumption).",
  };

  const context = {
    pop2016: 9511,
    pop2050: 13546,
    visitors2016: 5255503,
    visitorAdjPop2016: 23920,
    energy2016GJ: 5161772,
    energyCost2016: 152.5e6,
    popRfp: 10000,
    visitorsRfp: 4500000,
    solarKw2019: 844,
  };

  function interp(points, year) {
    if (year <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i];
      const [x0, y0] = points[i - 1];
      if (year <= x1) return y0 + ((y1 - y0) * (year - x0)) / (x1 - x0);
    }
    return points[points.length - 1][1];
  }

  /*
   * Annual reduction profile (kt) for an action, reconstructed so that the 2050 value and the
   * 2020-2050 cumulative total match p. ix. Linear ramp from 2020 to a full-effect year, then flat.
   * Actions whose cumulative implies larger early savings (e.g. solar while the grid is dirty) peak
   * early and decline to the 2050 value. This is an approximation, not CityInSight output.
   */
  function profile(a) {
    const years = [];
    for (let y = 2016; y <= 2050; y++) years.push(y);
    const v = a.v;
    const cum = a.cum;
    const out = {};
    if (v <= 0.0001) {
      // Small actions with zero 2050 effect: spread cumulative over 2022-2035, tapering.
      const span = 14;
      years.forEach((y) => {
        out[y] = y >= 2022 && y < 2022 + span ? (cum / span) * (1 - (y - 2022) / span) * 2 : 0;
      });
      return out;
    }
    const R = cum / v;
    if (R <= 30) {
      const F = Math.min(2049, Math.max(2021, 2020 + 2 * (30 - R)));
      years.forEach((y) => {
        if (y < 2020) out[y] = 0;
        else if (y < F) out[y] = (v * (y - 2020)) / (F - 2020);
        else out[y] = v;
      });
    } else {
      // Peak at 2022 then linear decline to v in 2050, sized to match cumulative.
      const peak = Math.max(v, (cum - 14.5 * v) / 15);
      years.forEach((y) => {
        if (y < 2020) out[y] = 0;
        else if (y <= 2022) out[y] = (peak * (y - 2020)) / 2;
        else out[y] = peak + ((v - peak) * (y - 2022)) / 28;
      });
    }
    return out;
  }

  actions.forEach((a) => { a.profile = profile(a); });

  const years = [];
  for (let y = 2016; y <= 2050; y++) years.push(y);

  return {
    SRC, targets, sectors, fuels2016, bauPoints, bauElecPoints, categories, classes, actions,
    finance, context, years,
    bau: (y) => interp(bauPoints, y),
    bauElec: (y) => interp(bauElecPoints, y),
    fmt: (n, d = 0) => Number(n).toLocaleString("en-CA", { minimumFractionDigits: d, maximumFractionDigits: d }),
    money: (n) => {
      const s = n < 0 ? "-" : "";
      const a = Math.abs(n);
      if (a >= 1e9) return s + "$" + (a / 1e9).toFixed(2) + "B";
      if (a >= 1e6) return s + "$" + (a / 1e6).toFixed(1) + "M";
      if (a >= 1e3) return s + "$" + (a / 1e3).toFixed(0) + "K";
      return s + "$" + a.toFixed(0);
    },
  };
})();
