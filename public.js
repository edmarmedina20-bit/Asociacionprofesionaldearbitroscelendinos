
document.getElementById("search-form").addEventListener("submit", e=>{
  e.preventDefault();
  let q = document.getElementById("search").value.toLowerCase();
  let m = JSON.parse(localStorage.getItem("members")||"[]");
  let f = m.find(x => x.name.toLowerCase()===q || x.dni===q);
  document.getElementById("result").innerHTML = f ?
    `<p style='color:green'><b>${f.name}</b> pertenece a la asociación</p>` :
    `<p style='color:red'>No encontrado</p>`;
});
