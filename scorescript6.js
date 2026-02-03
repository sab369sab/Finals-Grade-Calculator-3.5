
let te, lcs, sal, mn, ts1, tpmn, tpsal, tplcs, mee, asa, se;
let score;

document.getElementById("sub").onclick = function(){
    te = document.getElementById("te").value;
    lcs = document.getElementById("lcs").value;
    sal = document.getElementById("sal").value;
    mn = document.getElementById("mn").value;
    ts1 = document.getElementById("ts1").value;
    tpmn = document.getElementById("tpmn").value;
    tpsal = document.getElementById("tpsal").value;
    tplcs = document.getElementById("tplcs").value;
    mee = document.getElementById("mee").value;
    asa = document.getElementById("asa").value;
    se = document.getElementById("se").value;
    ///////////////////////////////////////////
    score=((ts1*2+mn*2)+(se*1+asa*1)+(mee*2+tplcs*1+tpsal*1+tpmn*1)+(lcs*2+sal*3)+te*1)/17;

    console.log(te);
    console.log(lcs);
    console.log(sal);
    console.log(mn);
    console.log(ts1);
    console.log(tpmn);
    console.log(tpsal);
    console.log(tplcs);
    console.log(mee);
    console.log(asa);
    console.log(se);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}