export type Zone = "wheels" | "spoiler" | "lighting" | "interior";
export type Category = "Wheels & Alloys" | "Exterior Aero & Styling" | "Interior & Seating" | "LED & Auxiliary Lighting" | "Protection & Car Care";
export type Install = "DIY" | "Workshop";

export interface Vehicle {
  slug: string; brand: string; model: string; variants: string[]; years: number[];
  body: "suv" | "hatch" | "offroad"; tagline: string; paint: string;
  hotspots: Record<Zone, { x: number; y: number }>;
}
export interface Accessory {
  slug: string; name: string; category: Category; zone: Zone; price: number; sku: string;
  material: string; warranty: string; install: Install[]; fits: string[]; // vehicle slugs
  blurb: string; fitmentNote: string; art: "wheel" | "spoiler" | "seat" | "liner" | "led" | "cover" | "mudflap" | "sunshade" | "camera" | "carekit" | "grille" | "rails";
  tags: string[];
}
export interface Review { name: string; city: string; vehicle: string; quote: string }
export interface Workshop { id: string; name: string; city: string; pincode: string; address: string; bays: number; brands: string[] }

export const BRANDS = ["Maruti Suzuki","Land Rover","Hyundai","Tata","Mahindra","Toyota","Honda","BMW","Mercedes-Benz","Volkswagen","Kia","Skoda"];

const H = (w:[number,number],s:[number,number],l:[number,number],i:[number,number]) => ({ wheels:{x:w[0],y:w[1]}, spoiler:{x:s[0],y:s[1]}, lighting:{x:l[0],y:l[1]}, interior:{x:i[0],y:i[1]} });

export const VEHICLES: Vehicle[] = [
  { slug:"grand-vitara", brand:"Maruti Suzuki", model:"Grand Vitara", variants:["Sigma","Delta","Zeta+","Alpha+ Hybrid"], years:[2022,2023,2024,2025,2026], body:"suv", tagline:"Strong-hybrid SUV, dressed in genuine accessories.", paint:"#7C8A96", hotspots:H([27,66],[80,33],[11,56],[52,38]) },
  { slug:"swift", brand:"Maruti Suzuki", model:"Swift", variants:["LXi","VXi","ZXi","ZXi+"], years:[2021,2022,2023,2024,2025,2026], body:"hatch", tagline:"Compact, quick and easy to personalise.", paint:"#B33A3A", hotspots:H([27,66],[79,31],[11,56],[52,38]) },
  { slug:"jimny", brand:"Maruti Suzuki", model:"Jimny", variants:["Zeta","Alpha"], years:[2023,2024,2025,2026], body:"offroad", tagline:"Trail-ready protection, factory-fitted feel.", paint:"#5F6B3C", hotspots:H([26,68],[82,28],[11,56],[52,36]) },
  { slug:"defender", brand:"Land Rover", model:"Defender", variants:["90 S","110 SE","110 X-Dynamic","130 Outbound"], years:[2021,2022,2023,2024,2025,2026], body:"offroad", tagline:"Expedition-grade parts for an icon.", paint:"#3F4A45", hotspots:H([25,68],[83,26],[11,56],[52,35]) },
  { slug:"creta", brand:"Hyundai", model:"Creta", variants:["E","EX","S(O)","SX(O)","N Line"], years:[2020,2021,2022,2023,2024,2025,2026], body:"suv", tagline:"City-smart SUV, tuned to your taste.", paint:"#2E3B52", hotspots:H([27,66],[80,32],[11,56],[52,38]) },
  { slug:"harrier", brand:"Tata", model:"Harrier", variants:["Smart","Pure","Adventure","Fearless+"], years:[2020,2021,2022,2023,2024,2025,2026], body:"suv", tagline:"Command presence, finished properly.", paint:"#8A6B2F", hotspots:H([27,67],[81,30],[11,56],[52,37]) },
];

export const ACCESSORIES: Accessory[] = [
  { slug:"forged-18-alloy", name:"Forged 18\" Multi-Spoke Alloy Wheel", category:"Wheels & Alloys", zone:"wheels", price:68500, sku:"APX-WH-1801", material:"Forged 6061-T6 aluminium, diamond-cut face", warranty:"3 years / unlimited km", install:["Workshop"], fits:["grand-vitara","creta","harrier","defender"], blurb:"Set of four, load-rated and TPMS-compatible, finished in satin graphite.", fitmentNote:"Saves 3.8 kg unsprung weight per corner with factory offset and hub-centric rings.", art:"wheel", tags:["Set of 4","TPMS ready"] },
  { slug:"carbon-roof-spoiler", name:"Carbon Fiber Aero Roof Spoiler", category:"Exterior Aero & Styling", zone:"spoiler", price:14900, sku:"APX-AE-2210", material:"2x2 twill carbon fibre, UV-stable clear coat", warranty:"2 years", install:["DIY","Workshop"], fits:["grand-vitara","creta","harrier","swift"], blurb:"Wind-tunnel profiled lip with integrated third brake lamp pass-through.", fitmentNote:"Uses factory roof holes and 3M VHB mounting, so no drilling and warranty-safe.", art:"spoiler", tags:["No drilling","Paint matched option"] },
  { slug:"touring-bucket-seat", name:"Bolstered Touring Bucket Seat", category:"Interior & Seating", zone:"interior", price:32800, sku:"APX-IN-3305", material:"Perforated nappa-grain leatherette, high-density foam", warranty:"2 years", install:["Workshop"], fits:["grand-vitara","harrier","defender","creta"], blurb:"Pair with side-airbag-safe covers and contour lumbar support.", fitmentNote:"Direct rail mount, retains seat sensors and airbag connectors.", art:"seat", tags:["Airbag safe","Pair"] },
  { slug:"tpe-floor-liners", name:"All-Weather 3D TPE Floor Liner Kit", category:"Protection & Car Care", zone:"interior", price:7900, sku:"APX-PC-4102", material:"Odourless TPE with raised 38 mm edge", warranty:"1 year", install:["DIY"], fits:["grand-vitara","swift","jimny","defender","creta","harrier"], blurb:"Laser-scanned to your cabin floor. Front, rear and boot pieces.", fitmentNote:"Locks to factory retention hooks. No pedal interference.", art:"liner", tags:["Laser scanned","DIY"] },
  { slug:"led-fog-lamp-kit", name:"Matrix LED Fog Lamp Kit", category:"LED & Auxiliary Lighting", zone:"lighting", price:6400, sku:"APX-LT-5120", material:"Die-cast housing, IP67, 4200 lumen pair", warranty:"2 years", install:["Workshop"], fits:["swift","creta","harrier","grand-vitara","jimny"], blurb:"Sharp cut-off beam, plug-and-play harness.", fitmentNote:"Uses OEM fog bezel and connector. No ECU fault codes.", art:"led", tags:["Plug and play","IP67"] },
  { slug:"drl-light-bar", name:"Sequential DRL Auxiliary Light Bar", category:"LED & Auxiliary Lighting", zone:"lighting", price:11200, sku:"APX-LT-5144", material:"Aluminium body, polycarbonate lens", warranty:"2 years", install:["Workshop"], fits:["defender","jimny","harrier"], blurb:"Roof or bumper mount, 6000K with amber turn sequence.", fitmentNote:"Bracket set cut to your model's roof-rail spacing.", art:"led", tags:["Off-road","Road legal mode"] },
  { slug:"premium-body-cover", name:"Tailored Weatherproof Body Cover", category:"Protection & Car Care", zone:"spoiler", price:4200, sku:"APX-PC-4150", material:"3-layer breathable fabric, UV-coated", warranty:"1 year", install:["DIY"], fits:["grand-vitara","swift","jimny","defender","creta","harrier"], blurb:"Fits antenna, mirrors and spoiler contours without flapping.", fitmentNote:"Pattern cut per model, with a tie-down loop below the door sills.", art:"cover", tags:["UV safe","DIY"] },
  { slug:"mudflap-set", name:"Moulded Mud Flap Set", category:"Protection & Car Care", zone:"wheels", price:2600, sku:"APX-PC-4188", material:"Flexible polyurethane, stainless fasteners", warranty:"1 year", install:["DIY","Workshop"], fits:["grand-vitara","swift","jimny","creta","harrier"], blurb:"Cuts stone chips and mud splatter on sills and rear doors.", fitmentNote:"Mounts on factory points, with no new holes.", art:"mudflap", tags:["Monsoon pick"] },
  { slug:"sunshade-set", name:"Custom-Fit Window Sunshade Set", category:"Interior & Seating", zone:"interior", price:1800, sku:"APX-IN-3390", material:"Foldable reflective polyester", warranty:"6 months", install:["DIY"], fits:["grand-vitara","swift","jimny","defender","creta","harrier"], blurb:"Keeps cabin up to 12 °C cooler on a parked car.", fitmentNote:"Cut to each window's exact profile.", art:"sunshade", tags:["Summer"] },
  { slug:"reverse-camera", name:"360° Surround Parking Camera", category:"LED & Auxiliary Lighting", zone:"lighting", price:21500, sku:"APX-LT-5201", material:"Four 1080p wide-angle cameras, IP68", warranty:"2 years", install:["Workshop"], fits:["grand-vitara","creta","harrier","defender"], blurb:"Bird's-eye view through the factory infotainment screen.", fitmentNote:"Integrates over the OEM head unit's CAN bus, so no extra monitor.", art:"camera", tags:["Factory display"] },
  { slug:"care-kit", name:"Genuine Ceramic Care Kit", category:"Protection & Car Care", zone:"spoiler", price:3600, sku:"APX-PC-4230", material:"SiO₂ ceramic coating, microfibre set", warranty:"Product guarantee", install:["DIY"], fits:["grand-vitara","swift","jimny","defender","creta","harrier"], blurb:"Nine-month gloss and hydrophobic protection in one weekend.", fitmentNote:"Safe on factory paint and PPF.", art:"carekit", tags:["Gift pick"] },
  { slug:"black-grille", name:"Gloss Black Honeycomb Grille", category:"Exterior Aero & Styling", zone:"lighting", price:8900, sku:"APX-AE-2260", material:"ABS with chrome-delete gloss coat", warranty:"2 years", install:["DIY","Workshop"], fits:["grand-vitara","creta","harrier","swift"], blurb:"Replaces the chrome mesh with a blacked-out honeycomb.", fitmentNote:"Clip-in fitment, keeps the front camera and radar window clear.", art:"grille", tags:["Black Edition"] },
  { slug:"roof-rails", name:"Aluminium Roof Rails with Cross Bars", category:"Exterior Aero & Styling", zone:"spoiler", price:12600, sku:"APX-AE-2290", material:"Anodised aluminium, 75 kg dynamic load", warranty:"3 years", install:["DIY","Workshop"], fits:["grand-vitara","creta","harrier","defender","jimny"], blurb:"Low-profile rails with lockable cross bars.", fitmentNote:"Bolt-on at factory points. Torque specs included.", art:"rails", tags:["Expedition"] },
];

export const BUNDLES = [
  { name:"Black Edition Kit", note:"Blackout styling, factory-clean.", slugs:["black-grille","carbon-roof-spoiler","forged-18-alloy"] },
  { name:"Monsoon Protection Pack", note:"Floors, flaps and a cover for the wet months.", slugs:["tpe-floor-liners","mudflap-set","premium-body-cover"] },
  { name:"Night Drive Pack", note:"See further, park easier.", slugs:["led-fog-lamp-kit","reverse-camera"] },
];

export const REVIEWS: Review[] = [
  { name:"Rohan Mehta", city:"Pune", vehicle:"Grand Vitara Alpha+", quote:"The roof spoiler went on with zero drilling and the dealer ran a full inspection. It looks like it left the factory that way." },
  { name:"Ananya Rao", city:"Hyderabad", vehicle:"Hyundai Creta SX(O)", quote:"I picked my car once, and every page showed only parts that fit. No more guessing from forum threads." },
  { name:"Vikram Singh", city:"Jaipur", vehicle:"Tata Harrier Fearless+", quote:"The alloy set came with hub rings and TPMS sensors sorted. My warranty stayed intact after workshop fitment." },
];

export const FAQS = [
  { q:"How do you guarantee a part fits my car?", a:"Every accessory is mapped to make, model, variant and year. Once you pick your vehicle, the whole store filters to parts that carry a verified fitment for it, and the product page confirms it before checkout." },
  { q:"Will accessories void my factory warranty?", a:"No part marked warranty-safe changes factory wiring, structure or software. Parts that touch the electrical system are installed at authorised workshops and the fitting is documented." },
  { q:"DIY or workshop fitment: which should I choose?", a:"Choose DIY for liners, covers, flaps, spoilers and shades, since each ships with a printed guide and tools. Wheels, seats, lighting and camera systems should go to a partner bay for torque, calibration and sign-off." },
  { q:"How long does delivery take?", a:"Most in-stock parts arrive in 3 to 5 working days across metro cities and 6 to 9 elsewhere. Forged wheels and seats are built to order and take about two weeks." },
  { q:"What is your return policy?", a:"Unused parts in original packaging can be returned within 14 days. Fitted parts are covered by the product warranty, and we handle defect claims directly." },
];

export const WORKSHOPS: Workshop[] = [
  { id:"w1", name:"Apex Bay Hyderabad", city:"Hyderabad", pincode:"500081", address:"Madhapur, HITEC City Road", bays:4, brands:["Maruti Suzuki","Hyundai","Tata","Land Rover"] },
  { id:"w2", name:"Apex Bay Banjara Hills", city:"Hyderabad", pincode:"500034", address:"Road No. 12, Banjara Hills", bays:2, brands:["Land Rover","BMW","Mercedes-Benz"] },
  { id:"w3", name:"Apex Bay Pune Baner", city:"Pune", pincode:"411045", address:"Baner-Pashan Link Road", bays:3, brands:["Maruti Suzuki","Hyundai","Tata","Mahindra"] },
  { id:"w4", name:"Apex Bay Bengaluru Whitefield", city:"Bengaluru", pincode:"560066", address:"ITPL Main Road", bays:5, brands:["Maruti Suzuki","Hyundai","Tata","Toyota","Kia"] },
  { id:"w5", name:"Apex Bay Mumbai Andheri", city:"Mumbai", pincode:"400053", address:"Andheri West, Link Road", bays:4, brands:["Maruti Suzuki","Land Rover","Hyundai","Tata"] },
  { id:"w6", name:"Apex Bay Delhi Okhla", city:"Delhi", pincode:"110020", address:"Okhla Industrial Area, Phase 2", bays:6, brands:["Maruti Suzuki","Hyundai","Tata","Land Rover","Honda"] },
];

export const SLOTS = ["09:00","10:30","12:00","14:00","15:30","17:00"];
export const CATEGORIES: Category[] = ["Wheels & Alloys","Exterior Aero & Styling","Interior & Seating","LED & Auxiliary Lighting","Protection & Car Care"];
export const ZONE_LABEL: Record<Zone,string> = { wheels:"Wheels", spoiler:"Rear Spoiler", lighting:"LED Lighting", interior:"Interior Cabin" };

export const inr = (n:number) => "₹" + n.toLocaleString("en-IN");
export const vehicleBySlug = (s:string) => VEHICLES.find(v=>v.slug===s);
export const accessoryBySlug = (s:string) => ACCESSORIES.find(a=>a.slug===s);