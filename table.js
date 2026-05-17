const table =document.createElement("table");
 table.className="data_table";

 document.body.appendChild(table);

 const headerow=document.createElement("tr");

 table.appendChild(headerow);
 const headers=[
    "Id","Name","Role","staus"
 ]
 headers.forEach(function(text){

    const th=document.createElement("th");
    th.textContent=text;
    headerow.appendChild(th);
     th.style.padding='12px';
      th.style.border='1px solid #334155';
 })


 const rowdata=[
    ['1','jon doe','Developer','Active'],
      ['2','jon doe','Developer','Active'],
        ['3','jon doe','Developer','Active']
 ]


 rowdata.forEach(function(rowItems){
    const tr=document.createElement('tr');
    table.appendChild(tr);
      rowItems.forEach(function(text) {
    const td = document.createElement("td");
    td.textContent = text;
    tr.appendChild(td);
  });
       tr.style.padding='12px';
      tr.style.border='1px solid #334155';
 });
 table.style.borderCollapse='collapse';
 table.style.width='100%';
document.body.style.color = "white";