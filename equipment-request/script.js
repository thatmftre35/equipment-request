let equipmentData = []
let equipmentCount = 0

fetch("equipment.csv")
.then(response => response.text())
.then(data => {

let rows = data.split("\n").slice(1)

rows.forEach(row => {

let cols = row.split(",")

if(cols.length >= 2){
equipmentData.push({
Type: cols[0].trim(),
Model: cols[1].trim()
})
}

})

console.log("Loaded equipment:", equipmentData)

})

document.getElementById("requestType").addEventListener("change", () => {

document.getElementById("equipmentSection").innerHTML = ""
equipmentCount = 0

})

function addEquipment(){

let typeSelect = document.getElementById("requestType").value

if(!typeSelect){
alert("Select Owned or Rental first")
return
}

equipmentCount++

let div = document.createElement("div")
div.className = "equipmentItem"

if(typeSelect === "owned"){

let types = [...new Set(equipmentData.map(e => e.Type))]

let options = types.map(t => `<option value="${t}">${t}</option>`).join("")

div.innerHTML = `

<label>Equipment Type</label>
<select onchange="loadModels(this,${equipmentCount})" id="type${equipmentCount}">
<option value="">Select</option>
${options}
</select>

<label>Model</label>
<select id="model${equipmentCount}">
<option value="">Select</option>
</select>

`

} else {

div.innerHTML = `

<label>Equipment Type</label>
<input id="type${equipmentCount}" placeholder="Equipment Type">

<label>Model (optional)</label>
<input id="model${equipmentCount}" placeholder="Model">

`

}

document.getElementById("equipmentSection").appendChild(div)

}

function loadModels(select,id){

let selectedType = select.value

let models = equipmentData
.filter(e => e.Type === selectedType)
.map(e => e.Model)

let modelDropdown = document.getElementById(`model${id}`)

modelDropdown.innerHTML = `<option value="">Select</option>`

models.forEach(m => {

modelDropdown.innerHTML += `<option value="${m}">${m}</option>`

})

}