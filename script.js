$(function(){
  const sales=[{m:"Jul",v:82000},{m:"Ago",v:96000},{m:"Sep",v:89000},{m:"Oct",v:112000},{m:"Nov",v:104000},{m:"Dic",v:128450}];
  const totals={month:128450,quarter:344450,year:1189200};
  $("#today").text(new Date().toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"}));
  function drawChart(){
    const canvas=document.getElementById("salesChart"), box=canvas.getBoundingClientRect(), ratio=window.devicePixelRatio||1;
    canvas.width=box.width*ratio;canvas.height=box.height*ratio;
    const c=canvas.getContext("2d");c.scale(ratio,ratio);
    const w=box.width,h=box.height,left=38,bottom=27,top=12,chartH=h-top-bottom,chartW=w-left-8,max=140000;
    c.clearRect(0,0,w,h);c.font="10px Arial";c.fillStyle="#8995a6";c.strokeStyle="#e9eef5";
    [0,50000,100000,150000].forEach(n=>{let y=top+chartH-(n/max)*chartH;c.beginPath();c.moveTo(left,y);c.lineTo(w-5,y);c.stroke();c.fillText(n===0?"0":(n/1000)+"k",2,y+3)});
    const gap=chartW/sales.length,bw=Math.min(29,gap*.55);
    sales.forEach((d,i)=>{let bh=d.v/max*chartH,x=left+i*gap+(gap-bw)/2,y=top+chartH-bh;c.fillStyle="#3988d8";c.beginPath();c.roundRect(x,y,bw,bh,5);c.fill();c.fillStyle="#7f8ca0";c.fillText(d.m,x+2,h-7)});
  }
  drawChart();$(window).on("resize",drawChart);
  $("#salesChart").on("click",function(e){
    const r=this.getBoundingClientRect(),x=e.clientX-r.left,idx=Math.max(0,Math.min(5,Math.floor((x/(r.width))*6)));
    $("#detail").text("Ventas de "+sales[idx].m+": $"+sales[idx].v.toLocaleString("es-MX")+". Dato simulado para el ejercicio.");
  }).on("mouseenter",function(){$(this).addClass("highlight")}).on("mouseleave",function(){$(this).removeClass("highlight")});
  $("#period").on("change",function(){const key=this.value;$("#sales").text("$"+totals[key].toLocaleString("es-MX"));$("#detail").hide().text("Vista actualizada: "+$(this).find("option:selected").text()+". Las cifras son simuladas.").fadeIn(350);});
  function filterRows(){
    const term=$("#search").val().toLowerCase().trim();let shown=0;
    $("[data-search]").each(function(){const match=$(this).data("search").toLowerCase().includes(term);$(this).toggle(match);if(match)shown++;});
    $("#inventory,#employees").each(function(){const parent=$(this);parent.find(".empty").remove();if(term&&parent.children(":visible").length===0)parent.append('<div class="empty">No se encontraron coincidencias.</div>');});
  }
  $("#search").on("keyup",filterRows).on("keydown",function(e){if(e.key==="Escape"){$(this).val("");filterRows();}});
  $("#clear").on("click",function(){$("#search").val("");filterRows();$("#search").trigger("focus");});
  $("#tipsButton").on("click",function(){const open=$(this).attr("aria-expanded")==="true";$(this).attr("aria-expanded",String(!open));$("#tips").slideToggle(250);$(this).find("span").text(open?"＋":"−");});
  $("#refresh").on("click",function(){$(".metric").hide().fadeIn(500);$("#detail").text("Los indicadores se actualizaron correctamente. Los datos son demostrativos.");});
  $("tbody tr,.employee").on("mouseenter",function(){$(this).addClass("highlight")}).on("mouseleave",function(){$(this).removeClass("highlight")});
  $(document).on("keydown",function(e){if(e.key===" / "|| (e.key==="/"&&e.target.tagName!=="INPUT")){$("#search").trigger("focus");}});
  $(".metric").hide().fadeIn(600);
});