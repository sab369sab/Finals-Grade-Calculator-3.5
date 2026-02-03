document.getElementById("sub").onclick = function(){

    // ===== BIOMOL =====
    let biomol = ((+biomol_td.value + +biomol_tp.value)/2 * 0.5 + +biomol_ctrl.value * 0.5);

    // ===== BIOCHIMIE =====
    let biochimie = ((+bioch_td.value + +bioch_tp.value)/2 * 0.5 + +bioch_ctrl.value * 0.5);

    // ===== CHIMIE INORGANIQUE =====
    let chimie = ((+chim_td.value + +chim_tp.value)/2 * 0.5 + +chim_ctrl.value * 0.5);

    // ===== BIOPHYSIQUE =====
    let biophysique = ((+biophy_td.value + +biophy_tp.value)/2 * 0.5 + +biophy_ctrl.value * 0.5);

    // ===== BIOSTAT =====
    let biostat = (+biostat_td.value * 0.4 + +biostat_ctrl.value * 0.6);

    //====== INFORMATIQUE =====
    let info =(+info_tp.value * 0.4 + +info_ctrl.value * 0.6);

    // ===== SIMPLE MODULES =====
    let eco = +document.getElementById("eco").value;
    let ang = +document.getElementById("ang").value;
    let fr = +document.getElementById("fr").value;

    // ===== FINAL SCORE WITH COEFFICIENTS =====
    let score = (
        biomol * 4 +
        biochimie * 3 +
        chimie * 2 +
        biophysique * 4 +
        biostat * 3 +
        info * 1 +
        eco * 1 +
        ang * 1 +
        fr * 1
    ) / 20;   // total coefficient = 20

    document.getElementById("sub").textContent = score.toFixed(2);
}
