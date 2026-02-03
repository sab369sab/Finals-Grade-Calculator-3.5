let elp,mi,csl,nc,er,c,mcmp,tpcsl,tpmi,tpmcmp,tpc,tpelp,ang4;
let score;

document.getElementById("sub").onclick = function() {
    elp = document.getElementById("elp").value;
    mi = document.getElementById("mi").value;
    csl = document.getElementById("csl").value;
    nc = document.getElementById("nc").value;
    er = document.getElementById("er").value;
    c = document.getElementById("c").value;
    mcmp = document.getElementById("mcmp").value;
    tpcsl = document.getElementById("tpcsl").value;
    tpmi = document.getElementById("tpmi").value;
    tpmcmp = document.getElementById("tpmcmp").value;
    tpc = document.getElementById("tpc").value;
    tpelp = document.getElementById("tpelp").value;
    ang4 = document.getElementById("ang4").value;
    score=((elp*2+mi*1+csl*2)+(nc*1+er*1)+(c*1+mcmp*3)+(tpcsl*1+tpmi*1+tpmcmp*1+tpc*1+tpelp*1)+(ang4*1))/17;

    console.log(elp);
    console.log(mi);
    console.log(csl);
    console.log(nc);
    console.log(er);
    console.log(c);
    console.log(mcmp);
    console.log(tpcsl);
    console.log(tpmi);
    console.log(tpmcmp);
    console.log(tpc);
    console.log(tpelp);
    console.log(ang4);
    console.log(score);
    document.getElementById("sub").textContent = `Score: ${score.toFixed(2)}`;
};