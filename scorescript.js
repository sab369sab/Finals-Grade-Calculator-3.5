
let opt, asm, slmv, ts, rpc, tpslmv, tpts, tpasm, web, ce, ang5;
let score;

document.getElementById("sub").onclick = function(){
    opt = document.getElementById("opt").value;
    asm = document.getElementById("asm").value;
    slmv = document.getElementById("slmv").value;
    ts = document.getElementById("ts").value;
    rpc = document.getElementById("rpc").value;
    tpslmv = document.getElementById("tpslmv").value;
    tpts = document.getElementById("tpts").value;
    tpasm = document.getElementById("tpasm").value;
    web = document.getElementById("web").value;
    ce = document.getElementById("ce").value;
    ang5 = document.getElementById("ang5").value;
    ///////////////////////////////////////////
    score=((opt*2+asm*2)+(slmv*3+ts*2)+(rpc*2+tpasm*1+tpslmv*1+tpts*1)+(web*1+ce*1)+ang5*1)/17;

    console.log(opt);
    console.log(asm);
    console.log(slmv);
    console.log(ts);
    console.log(rpc);
    console.log(tpslmv);
    console.log(tpts);
    console.log(tpasm);
    console.log(web);
    console.log(ce);
    console.log(ang5);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}
    