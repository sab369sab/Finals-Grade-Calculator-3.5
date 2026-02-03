
let ther, phy2, math2, mst2, ang2, fr2, tpch2, tpphy2, info2, meth2;
let score;

document.getElementById("sub").onclick = function(){
    ther = document.getElementById("ther").value;
    phy2 = document.getElementById("phy2").value;
    math2 = document.getElementById("math2").value;
    mst2 = document.getElementById("mst2").value;
    ang2 = document.getElementById("ang2").value;
    fr2 = document.getElementById("fr2").value;
    tpch2 = document.getElementById("tpch2").value;
    tpphy2 = document.getElementById("tpphy2").value;
    info2 = document.getElementById("info2").value;
    meth2 = document.getElementById("meth2").value;
    ///////////////////////////////////////////
    score=((ther*3+phy2*3+math2*3)+(ang2*1+fr2*1)+(tpch2*1+tpphy2*1+info2*2+meth2*1)+mst2*1)/17;

    console.log(ther);
    console.log(phy2);
    console.log(math2);
    console.log(mst2);
    console.log(ang2);
    console.log(fr2);
    console.log(tpch2);
    console.log(tpphy2);
    console.log(info2);
    console.log(meth2);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(1)}`;
}