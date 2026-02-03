
let elec1, electhec1, eage, ee, ov, math3, ps, tpelec, info3, tpov, ang3;
let score;

document.getElementById("sub").onclick = function(){
    elec1 = document.getElementById("elec1").value;
    electhec1 = document.getElementById("electech1").value;
    eage = document.getElementById("eage").value;
    ee = document.getElementById("ee").value;
    ov = document.getElementById("ov").value;
    math3 = document.getElementById("math3").value;
    ps = document.getElementById("ps").value;
    tpelec = document.getElementById("tpelec").value;
    info3 = document.getElementById("info3").value;
    tpov = document.getElementById("tpov").value;
    ang3 = document.getElementById("ang3").value;
    ///////////////////////////////////////////
    score=((elec1*2+electhec1*2)+(eage*1+ee*1)+(ps*2+tpelec*1+info3*1+tpov*1)+(ov*2+math3*3)+ang3*1)/17;

    console.log(elec1);
    console.log(electhec1);
    console.log(eage);
    console.log(ee);
    console.log(ov);
    console.log(math3);
    console.log(ps);
    console.log(tpelec);
    console.log(info3);
    console.log(tpov);
    console.log(ang3);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}