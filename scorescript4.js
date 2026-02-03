
let sae, act, ccm, mf, iea, pfc, tpapi, tpbcri, tpca, ppge, api, bcri;
let score;

document.getElementById("sub").onclick = function(){
    sae = document.getElementById("sae").value;
    act = document.getElementById("act").value;
    ccm = document.getElementById("ccm").value;
    mf = document.getElementById("mf").value;
    iea = document.getElementById("iea").value;
    pfc = document.getElementById("pfc").value;
    tpapi = document.getElementById("tpapi").value;
    tpbcri = document.getElementById("tpbcri").value;
    tpca = document.getElementById("tpca").value;
    ppge = document.getElementById("ppge").value;
    api = document.getElementById("api").value;
    bcri = document.getElementById("bcri").value;
    ///////////////////////////////////////////
    score=((sae*2+act*2+ccm*1)+(mf*1+iea*1)+(pfc*2+tpapi*1+tpbcri*1+tpca*1)+(api*3+bcri*1)+ppge*1)/17;

    console.log(sae);
    console.log(act);
    console.log(ccm);
    console.log(mf);
    console.log(iea);
    console.log(pfc);
    console.log(tpapi);
    console.log(tpbcri);
    console.log(tpca);
    console.log(ppge);
    console.log(api);
    console.log(bcri);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}