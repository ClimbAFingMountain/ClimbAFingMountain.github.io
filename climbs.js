// ============================================================
//  CAFM Climb Data
//  To add a new climb, copy the last entry and fill in:
//    year  - the year of the climb
//    name  - mountain name
//    lat   - latitude  (decimal degrees, find on Google Maps)
//    lng   - longitude (decimal degrees, negative = west)
//    elev  - summit elevation as a string, e.g. "12,000'"
//    merch - merch item for that year, or "??" if unknown
//    geojson - filename (no extension) of the GeoJSON route file
//              uploaded to the ClimbAFingMountain GitHub repo
//    color - route line color ("red", "purple", etc.)
// ============================================================

const climbs = [
  { year: 2004, name: "Mount Whitney",   lat:  36.578581, lng: -118.291994, elev: "14,505'", merch: "Head bands",                geojson: "CAFM2004MountWhitney",   color: "red" },
  { year: 2005, name: "Mount Tallac",    lat:  38.906,    lng: -120.0988,   elev: "9,739'",  merch: "—",                         geojson: "CAFM2005MountTallac",    color: "red" },
  { year: 2006, name: "Lassen Peak",     lat:  40.4881,   lng: -121.5049,   elev: "10,457'", merch: "Pineapple Upside Down Cake",geojson: "CAFM2006LassenPeak",     color: "red" },
  { year: 2007, name: "Mount Tamalpais", lat:  37.9235,   lng: -122.5965,   elev: "2,579'",  merch: "—",                         geojson: "CAFM2007MountTamalpais", color: "red" },
  { year: 2008, name: "Mount Diablo",    lat:  37.8816,   lng: -121.9142,   elev: "3,849'",  merch: "Sub hour Diablo shirt",     geojson: "CAFM2008MtDiablo",       color: "red" },
  { year: 2009, name: "Half Dome",       lat:  37.7459,   lng: -119.5332,   elev: "8,839'",  merch: "Headbands",                 geojson: "CAFM2009HalfDome",       color: "red" },
  { year: 2010, name: "Wheeler Peak",    lat:  36.5569,   lng: -105.4168,   elev: "13,167'", merch: "Elmer Fudd Hats",           geojson: "CAFM2010WheelerPeak",    color: "red" },
  { year: 2011, name: "Lone Mountain",   lat:  36.238333, lng: -115.316389, elev: "3,342'",  merch: "Cancer bands",              geojson: "CAFM2011LoneMountain",   color: "red" },
  { year: 2012, name: "Mount Shasta",    lat:  41.409767, lng: -122.20118,  elev: "14,179'", merch: "Aviators",                  geojson: "CAFM2012MountShasta",    color: "red" },
  { year: 2013, name: "Telescope Peak",  lat:  36.1699,   lng: -117.0892,   elev: "11,043'", merch: "Thug Life Beanie",          geojson: "CAFM2013TelescopePeak",  color: "red" },
  { year: 2014, name: "Mount Adams",     lat:  46.2024,   lng: -121.491,    elev: "12,281'", merch: "Portland",                  geojson: "CAFM2014MountAdams",     color: "red" },
  { year: 2015, name: "Mount Rainier",   lat:  46.8523,   lng: -121.7603,   elev: "14,411'", merch: "Yellow gloves",             geojson: "CAFM2015MountRainier",   color: "red" },
  { year: 2016, name: "Mount Hood",      lat:  45.3736,   lng: -121.696,    elev: "11,249'", merch: "Boyz On Hood",              geojson: "CAFM2016MountHood",      color: "red" },
  { year: 2017, name: "Mount Ritter",    lat:  37.6894,   lng: -119.199,    elev: "13,149'", merch: "T-Shirt",                   geojson: "CAFM2017MountRitter",    color: "red" },
  { year: 2018, name: "Mount Lyell",     lat:  37.7395,   lng: -119.2717,   elev: "13,120'", merch: "Mtn Beanies",               geojson: "CAFM2018MountLyell",     color: "red" },
  { year: 2019, name: "Eldorado Peak",   lat:  48.5376,   lng: -121.1343,   elev: "8,868'",  merch: "??",                        geojson: "CAFM2019EldoradoPeak",   color: "red" },
  { year: 2020, name: "Marin 5 Peaks",   lat:  37.9635,   lng: -122.5995,   elev: "2,579'",  merch: "Face masks",                geojson: "CAFM2020Marin5Peaks",    color: "red" },
  { year: 2021, name: "Wilson Peak",     lat:  37.8603,   lng: -107.9848,   elev: "14,017'", merch: "Jackets",                   geojson: "CAFM2021WilsonPeak",     color: "red" },
  { year: 2022, name: "Cloudripper",     lat:  37.142626, lng: -118.530622, elev: "13,525'", merch: "??",                        geojson: "CAFM2022Cloudripper",    color: "red" },
  { year: 2023, name: "Mount Rundle",    lat:  51.1483981,lng: -115.4945043,elev: "9,672'",  merch: "Hats",                      geojson: "CAFM2023MountRundle",    color: "red" },
  { year: 2024, name: "Mount Lyell",     lat:  37.7395,   lng: -119.2717,   elev: "13,120'", merch: "Socks",                     geojson: "CAFM2024MountLyell",     color: "purple" },
  { year: 2025, name: "Mt St Helena",    lat:  38.6694,   lng: -122.6333,   elev: "4,341'",  merch: "Wine Decanters",            geojson: "CAFM2025MtStHelena",     color: "red" },
  { year: 2026, name: "Mt Rose",         lat:  39.3438,   lng: -119.9171,   elev: "10,785'", merch: "Reno Shot Glasses",         geojson: "CAFM2026MtRose",         color: "red" },

  // ── Add future climbs below this line ──────────────────────
  // { year: 2027, name: "Mountain Name", lat: 00.0000, lng: -000.0000, elev: "0,000'", merch: "??", geojson: "CAFM2027MountainName", color: "red" },
  // If no GeoJSON route file exists yet, set geojson: null
];
