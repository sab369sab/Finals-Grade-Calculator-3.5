
let math1, sm, phy1, ang1, fr, tpch, tpphy, info1, meth, mst;
let score;

document.getElementById("sub").onclick = function(){
    math1 = document.getElementById("math1").value;
    sm = document.getElementById("sm").value;
    phy1 = document.getElementById("phy1").value;
    ang1 = document.getElementById("ang1").value;
    fr = document.getElementById("fr").value;
    tpch = document.getElementById("tpch").value;
    tpphy = document.getElementById("tpphy").value;
    info1 = document.getElementById("info1").value;
    meth = document.getElementById("meth").value;
    mst = document.getElementById("mst").value;
    ///////////////////////////////////////////
    score=((math1*3+sm*3+phy1*3)+(ang1*1+fr*1)+(tpch*1+tpphy*1+info1*2+meth*1)+mst*1)/17;

    console.log(math1);
    console.log(sm);
    console.log(phy1);
    console.log(ang1);
    console.log(fr);
    console.log(tpch);
    console.log(tpphy);
    console.log(info1);
    console.log(meth);
    console.log(mst);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}