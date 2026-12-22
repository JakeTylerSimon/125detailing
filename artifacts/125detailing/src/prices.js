export const services=[
  ['Basic maintenance',[75,100],'Regular upkeep, inside and out','Hand wash, wheels, tires, light vacuum, wipe-down and glass.',[0,1,2,3,5],1],
  ['Interior detail',[175,225],'Cabin, seats and crevices','Vacuuming, crevices, plastics, leather and interior glass. Shampoo and extraction are optional.',[3],3],
  ['Exterior detail',[125,175],'Decontamination and sealant','Hand wash, wheels, tires, iron and clay decontamination, then paint sealant.',[0,1,2,5],2],
  ['One-step paint correction',[350,450],'Single-stage machine polish','Wash, paint decontamination, single-stage machine polish and sealant.',[0,1,2,4,5],4],
  ['Two-step paint correction',[600,800],'Compound and finishing polish','Wash and decontamination, followed by compounding, a finishing polish and sealant.',[0,1,2,4,5],4],
  ['1-year ceramic coating',[500,650],'Paint coating with polishing','Wash, iron and clay decontamination, one-step polish, panel prep and a one-year paint coating.',[0,1,2,4,5],5],
  ['7-year ceramic coating',[950,1200],'Extended paint protection','Wash, iron and clay decontamination, one-step polish, panel prep and a seven-year paint coating.',[0,1,2,4,5],5],
];
export const extras=[
  ['Clay bar treatment',[50,75],id=>id===0,'Included with exterior and paint packages.'],
  ['Carpet & cloth-seat extraction',[75,100],id=>id===1,'Shampoo and extraction of carpets, mats and cloth seats.'],
  ['Two-step correction upgrade',[250,350],id=>id>=5,'Replaces the included one-step polish.'],
  ['Headlight restoration',[125,125],()=>true,'Both lenses, sanded and polished as needed, then UV protected.']
];
export const vehicles = ['Sedan', 'Truck'];
export const money = amount => '$' + amount.toLocaleString('en-US');
export function estimateFor(id,vehicle,chosen) {
  return [...chosen].reduce((sum,k) => sum + (extras[k][2](id) ? extras[k][1][vehicle] : 0),services[id][1][vehicle]);
}
