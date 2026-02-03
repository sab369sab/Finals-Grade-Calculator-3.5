
let snl,sestr,elep,api2,rnr,tpsnl,tpsestr,tpapi2,coo,v,iv;
let score;

document.getElementById("sub").onclick = function(){
    snl = document.getElementById("snl").value;
    sestr = document.getElementById("sestr").value;
    elep = document.getElementById("elep").value;
    api2 = document.getElementById("api2").value;
    rnr = document.getElementById("rnr").value;
    coo = document.getElementById("coo").value;
    tpsnl = document.getElementById("tpsnl").value;
    tpsestr = document.getElementById("tpsestr").value;
    tpapi2 = document.getElementById("tpapi2").value;
    v = document.getElementById("v").value;
    iv = document.getElementById("iv").value;
    ///////////////////////////////////////////
    score=((snl*3+sestr*2)+(elep*2+api2*2)+(coo*2+tpsnl*1+tpsestr*1+tpapi2*1)+(v*1+iv*1)+rnr*1)/17;

    console.log(snl);
    console.log(sestr);
    console.log(api2);
    console.log(elep);
    console.log(coo);
    console.log(tpsnl);
    console.log(tpsestr);
    console.log(tpapi2);
    console.log(v);
    console.log(iv);
    console.log(rnr);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}