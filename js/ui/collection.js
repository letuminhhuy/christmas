/* [ui/collection.js] Bộ sưu tập thẻ, lưu trong trình duyệt (localStorage) nên lần sau vào lại vẫn nhớ. */
const COLL_KEY='xmas2026.collection';
const collectTotal=GIFT_POOL.common.length+GIFT_POOL.rare.length+GIFT_POOL.secret.length;
let owned=new Set();
try{owned=new Set(JSON.parse(localStorage.getItem(COLL_KEY)||'[]'))}catch(e){}
function collect(id){ // trả về true nếu là thẻ mới
  const isNew=!owned.has(id);owned.add(id);
  try{localStorage.setItem(COLL_KEY,JSON.stringify([...owned]))}catch(e){}
  return isNew}
const collectCount=()=>owned.size;