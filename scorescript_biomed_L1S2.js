let math2, chimie2, physique2, metho2, info2, hist, biov, fr2, ang2;
let score;

document.getElementById("sub").onclick = function(){
    math2     = document.getElementById("math2").value;
    chimie2   = document.getElementById("chimie2").value;
    physique2 = document.getElementById("physique2").value;
    metho2    = document.getElementById("metho2").value;
    info2     = document.getElementById("info2").value;
    hist      = document.getElementById("hist").value;
    biov      = document.getElementById("biov").value;
    fr2       = document.getElementById("fr2").value;
    ang2      = document.getElementById("ang2").value;
    ///////////////////////////////////////////
    score=((chimie2*4+physique2*3+math2*2)+(metho2*1+info2*2)+(hist*2+biov*4)+(fr2*1+ang2*1))/20;

    console.log(math2);
    console.log(chimie2);
    console.log(physique2);
    console.log(metho2);
    console.log(info2);
    console.log(hist);
    console.log(biov);
    console.log(fr2);
    console.log(ang2);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}