const shops=[
 ['01','ชัยมหาเบเกอรี & ซูเปอร์มาร์เก็ต',102.8377546,16.430222],
 ['06','ตั้งฮะเฮียง',102.8368084,16.4321324],
 ['02','เคี้ยงมินิมาร์ท',102.8335431,16.4304847],
 ['02','เคี้ยงซูเปอร์มาร์เก็ต',102.8371401,16.4303059]
]
const box=document.querySelector('#shopMap'), list=document.querySelector('#keys')
let map
function start(){
 if(map){map.resize();return}
 if(!window.maplibregl||maplibregl.supported?.()===false){box.textContent='อุปกรณ์นี้ไม่รองรับแผนที่ เลือกชื่อร้านด้านล่างเพื่อเปิด Google Maps';return}
 try{map=new maplibregl.Map({container:box,center:[102.836,16.431],zoom:16,style:{version:8,sources:{
 blocks:{type:'geojson',data:'data/buildings.geojson',attribution:'© OpenStreetMap contributors · Overture Maps'},
 roads:{type:'geojson',data:'data/roads.geojson'}},layers:[
 {id:'paper',type:'background',paint:{'background-color':'#f4eddf'}},
 {id:'blocks',source:'blocks',type:'fill',paint:{'fill-color':'#ced9da','fill-outline-color':'#b6c7cd'}},
 {id:'edge',source:'roads',type:'line',paint:{'line-width':9,'line-color':'#e2d3ba'}},
 {id:'street',source:'roads',type:'line',paint:{'line-width':6,'line-color':'white'}},
 {id:'sri',source:'roads',type:'line',filter:['==','name','ถนนศรีจันทร์'],paint:{'line-width':7,'line-color':'#efbd75'}}]}})
 map.addControl(new maplibregl.NavigationControl({showCompass:false}))}catch(e){box.textContent="เปิดแผนที่ไม่ได้ เลือกชื่อร้านด้านล่างเพื่อดูบน Google Maps";map=null;return}
 const reset=()=>map.fitBounds([[102.83354,16.4302],[102.83776,16.43214]],{padding:55,duration:0})
 reset();document.querySelector('#all').onclick=reset
 shops.forEach(([id,name,x,y],i)=>{
 const el=document.createElement('button');el.className='pin'+(i>1?' possible':'');el.textContent=id+(i>1?'?':'');el.title=name
 const marker=new maplibregl.Marker({element:el}).setLngLat([x,y]).addTo(map)
 const select=()=>{map.easeTo({center:[x,y],zoom:18});document.querySelector('#picked').textContent=name+(i>1?' · รอยืนยันสาขา':'') }
 el.onclick=select;list.children[i].onclick=select
 })
}
shops.forEach(([id,name,x,y],i)=>{
 const btn=document.createElement('button');btn.textContent=id+' · '+name+(i>1?' (รอยืนยัน)':'');btn.onclick=()=>window.open('https://www.google.com/maps?q='+y+','+x,'_blank','noopener');list.append(btn)
})
document.querySelectorAll('tbody tr').forEach(row=>{
 const cells=row.querySelectorAll('td');if(!cells.length)return
 const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(cells[1].textContent+' ขอนแก่น');a.textContent='ค้นหา ↗';a.target='_blank';a.rel='noopener';cells[1].append('　',a)
})
function update(){if(!document.querySelector('#shops').hidden)start()}
addEventListener('hashchange',update);update()
