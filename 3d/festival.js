// Schematic positions interpolated from the Canva street grid, not navigation data.
window.festivalData=(data,inside)=>{
 const stops=[
 [102.83765,16.43155,'Kuk Kuk Art Space'],
 [102.83756,16.43092],
 [102.8377546,16.430222,'ชัยมหา',true],
 [102.83723,16.43008],
 [102.83614,16.43047],
 [102.83704,16.43274],
 [102.8369065,16.4314599,'ตลาดโต้รุ่งร่วมจิตร',true],
 [102.8367935,16.4320951,'ตั้งฮะเฮียง',true],
 [102.83546,16.43069],
 [102.83394,16.43047],
 [102.83262,16.43098],
 [102.83213,16.43063],
 [102.83134,16.43076,'แก่นเก็ต']
 ];
 const pins=stops.map(([x,y,name,known],i)=>({id:String(i+1),xy:[x,y],name:name||'จุดเดินที่ '+(i+1),known,group:i===6?'สาย 1 และ 2':i<6?'สาย 1':'สาย 2'}));
 const routes=[pins.slice(0,7),pins.slice(6)].map(a=>a.map(p=>p.xy));
 const seen=new Set();
 data.pois.features=data.pois.features.filter(f=>{
  const name=f.properties.name?.trim(),xy=f.geometry.coordinates;
  if(!name)return false;
  const id={'Ad Lib @ Khon Kaen Innovation Centre':'E04','ศรีจันทร์นมสด':'E12'}[name];
  if(id){pins.push({id,xy,name,known:true,group:'นิทรรศการ'});return false}
  if(/ตลาดร่วมจิตร|ธนาคารกรุงเทพ|ศรีคุรุสิงห์สภา|ชัยมหา|ตั้งฮะเฮียง|เคี้ยง|โต้รุ่งร่วมจิต|แก่นเก็ต|kuk kuk|Seasons 27 at Ad Lib|เองเกฮึ้ง|สูทเซ็นเตอร์|อื้อเกียเฮียง|เฟิร์สคัลเลอร์|คลังนานา|เต้าหู้ร้อยปี/i.test(name))return false;
  const key=name.normalize('NFKC').toLowerCase().replace(/[\s.()-]/g,'');
  if(seen.has(key)||!data.zones.features.some(z=>inside(xy,z.geometry.coordinates[0])))return false;
  seen.add(key);return true
 });
 data.landmarks={type:'FeatureCollection',features:[]};
 return {pins,routes}
}
