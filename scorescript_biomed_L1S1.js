let math, chimie, physique, metho, info, bio, bioa, fr, ang;
let score;

document.getElementById("sub").onclick = function(){
    math     = document.getElementById("math").value;
    chimie   = document.getElementById("chimie").value;
    physique = document.getElementById("physique").value;
    metho    = document.getElementById("metho").value;
    info     = document.getElementById("info").value;
    bio      = document.getElementById("bio").value;
    bioa     = document.getElementById("bioa").value;
    fr       = document.getElementById("fr").value;
    ang      = document.getElementById("ang").value;
    ///////////////////////////////////////////
    score=((chimie*3+physique*2+math*2)+(metho*1+info*2)+(bio*4+bioa*3)+(fr*1+ang*1))/19;

    console.log(math);
    console.log(chimie);
    console.log(physique);
    console.log(metho);
    console.log(info);
    console.log(bio);
    console.log(bioa);
    console.log(fr);
    console.log(ang);
    console.log(score);
    document.getElementById("sub").textContent= `${score.toFixed(2)}`;
}