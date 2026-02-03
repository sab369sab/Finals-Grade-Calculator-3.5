
let cm, ci, ca, crm, sed, fpv, si, tpfpv, tpcrm, tpca, rdcm;
let score;

document.getElementById("sub").onclick = function(){
    cm = document.getElementById("cm").value;
    ci = document.getElementById("ci").value;
    ca = document.getElementById("ca").value;
    crm = document.getElementById("crm").value;
    sed = document.getElementById("sed").value;
    fpv = document.getElementById("fpv").value;
    si = document.getElementById("si").value;
    tpfpv = document.getElementById("tpfpv").value;
    tpcrm = document.getElementById("tpcrm").value;
    tpca = document.getElementById("tpca").value;
    rdcm = document.getElementById("rdcm").value;
    ///////////////////////////////////////////
    score=((cm*1+ci*1)+(ca*3+crm*2)+(si*2+tpfpv*1+tpcrm*1+tpca*1)+(sed*2+fpv*2)+rdcm*1)/17;

    console.log(cm);
    console.log(ci);
    console.log(ca);
    console.log(crm);
    console.log(sed);
    console.log(fpv);
    console.log(si);
    console.log(tpfpv);
    console.log(tpcrm);
    console.log(tpca);
    console.log(rdcm);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}