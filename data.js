/* CampusDash sample data. Edit shops, items, locations and fees here. */
const SHOPS=[
{id:1,name:"Campus Print & Copy Centre",cat:"Print & Copy",icon:"🖨️",open:true,hours:"9 AM – 6 PM",print:true,items:[
["Passport photos (6 pcs)",40,"📸"],["Lamination (A4, per sheet)",20,"🧾"],["Scan to PDF (per page)",5,"📠"]]},
{id:2,name:"Forms & Documents Desk",cat:"Forms & Documents",icon:"📝",open:true,hours:"10 AM – 5 PM",items:[
["Enrollment form (printed set)",15,"📝","Sample form. Check your university's current format."],
["Bonafide certificate request form",5,"🎓"],["No-dues form",5,"📋"],["Migration certificate form",10,"📄"],
["ID card application form",5,"🪪"],["Fee refund application form",5,"💳"]]},
{id:3,name:"Notary & Stamp Desk",cat:"Affidavits & Stamp Paper",icon:"⚖️",open:true,hours:"11 AM – 3 PM",items:[
["General affidavit (draft + stamp paper)",150,"⚖️","Sample price. You must visit the desk to sign before the notary.",true],
["Name / address correction affidavit",180,"⚖️","Sample price. You must visit the desk to sign before the notary.",true],
["Stamp paper ₹100",110,"📜"],["Stamp paper ₹10",15,"📜"]]},
{id:4,name:"Paper & Pen Store",cat:"Stationery",icon:"✏️",open:true,hours:"9 AM – 6 PM",items:[
["Notebook (200 pg)",60,"📓"],["Gel Pen (pack of 5)",35,"🖊️"],["A4 Sheets (20)",30,"📄"],["Plastic File Folder",25,"📁"],["Envelopes (10)",20,"✉️"],["Highlighter Set",80,"🖍️"]]}];
SHOPS.forEach(s=>s.items=s.items.map((x,i)=>({id:s.id*100+i,shop:s.id,name:x[0],price:x[1],icon:x[2],note:x[3]||"",visit:!!x[4]})));
const ALLP=SHOPS.flatMap(s=>s.items);
// Custom print job prices (sample): per page by colour, plus finishing per copy
const PRINT={shop:1,rate:{bw:2,color:10},finish:{none:0,staple:5,spiral:40}};
// Campus locations (later: managed by admin from the database)
const LOC={"Block A (Academic)":["Room 101","Room 102","Room 201","Dept. of Computer Applications"],"Block B (Labs)":["Computer Lab 1","Computer Lab 2","Seminar Hall"],"Boys Hostel 1":["Main gate","Mess entrance"],"Girls Hostel":["Main gate","Mess entrance"],"Library":["Reading hall entrance"],"Admin Office":["Reception"]};
let FEE=20;const FREE_ABOVE=300;
// Demo dashboards save settings in localStorage: delivery fee (admin) and closed shops (shop desk)
try{const f=JSON.parse(localStorage.getItem("cd_fee"));if(Number.isInteger(f)&&f>=0&&f<=100)FEE=f}catch(e){}
try{(JSON.parse(localStorage.getItem("cd_closed"))||[]).forEach(id=>{const s=SHOPS.find(x=>x.id===id);if(s)s.open=false})}catch(e){}
const STAT=["Placed","Accepted","Preparing","Ready for pickup","On the way","Delivered"];

// Sample lists (later: managed by admin from the database)
const DEPTS=["MCA","BCA","B.Tech (CSE)","B.Sc","M.Sc","MBA","B.Com","Law","Pharmacy","Education","Administration / Staff"];
const PARTNERS=["Rohit Kumar","Anita Das","Imran Sheikh"];
