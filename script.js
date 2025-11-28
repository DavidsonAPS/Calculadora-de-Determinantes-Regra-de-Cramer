// Tema claro/escuro
document.body.setAttribute("data-theme", localStorage.getItem("tema") || "dark");
document.getElementById("themeToggle").onclick = () => {
    const atual = document.body.getAttribute("data-theme");
    const novo = atual === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", novo);
    localStorage.setItem("tema", novo);
};

// Histórico — só adiciona quando clica em calcular
function adicionarHistorico(a11,a12,b1,a21,a22,b2,A,B){
    const tabela = document.getElementById("tabelaHistorico").querySelector("tbody");
    const linha = document.createElement("tr");
    linha.classList.add("historico-linha");
    linha.innerHTML = `
        <td>${a11}</td><td>${a12}</td><td>${b1}</td>
        <td>${a21}</td><td>${a22}</td><td>${b2}</td>
        <td>${A.toFixed(2)}</td><td>${B.toFixed(2)}</td>
    `;
    tabela.appendChild(linha);
}

// Animação "voando" dos números para resultado
function animarInputs(){
    const inputs = document.querySelectorAll(".grid input");
    inputs.forEach(input => {
        input.style.transition = "transform 0.5s ease, background 0.5s";
        input.style.transform = "translateY(-10px)";
        setTimeout(() => input.style.transform = "translateY(0)", 500);
    });
}

// Passo a passo com MathJax e destaque
function animarPassoAPasso(D, DA, DB){
    const res = document.getElementById("resultado");
    res.innerHTML = `
        <h2>🧮 Passo a Passo</h2>
        <p>\\( D = a_{11}a_{22} - a_{12}a_{21} = ${D} \\)</p>
        <p>\\( D_a = b_1 a_{22} - a_{12} b_2 = ${DA} \\)</p>
        <p>\\( D_b = a_{11} b_2 - b_1 a_{21} = ${DB} \\)</p>
        <hr>
    `;
    MathJax.typeset();
}

// Reset do sistema
function resetSistema(){
    document.querySelectorAll(".grid input").forEach(i => i.value="");
    document.getElementById("resultado").style.display="none";
    document.querySelector("#tabelaHistorico tbody").innerHTML="";
}

// Cálculo do sistema
function calcularSistema(){
    const a11=parseFloat(document.getElementById("a11").value||0);
    const a12=parseFloat(document.getElementById("a12").value||0);
    const b1=parseFloat(document.getElementById("b1").value||0);
    const a21=parseFloat(document.getElementById("a21").value||0);
    const a22=parseFloat(document.getElementById("a22").value||0);
    const b2=parseFloat(document.getElementById("b2").value||0);

    const res = document.getElementById("resultado");
    res.style.display="block";

    const D  = a11*a22 - a12*a21;
    const DA = b1*a22 - a12*b2;
    const DB = a11*b2 - b1*a21;

    animarInputs();

    if(D===0){
        res.innerHTML="<h2 style='color:var(--error)'>❌ O sistema não tem solução única (D=0)</h2>";
        return;
    }

    const A = DA/D;
    const B = DB/D;

    animarPassoAPasso(D,DA,DB);

    res.innerHTML += `
        <h2 style="color:var(--success)">Resultado Final</h2>
        <p>A = <b>${A.toFixed(2)}</b></p>
        <p>B = <b>${B.toFixed(2)}</b></p>
    `;

    adicionarHistorico(a11,a12,b1,a21,a22,b2,A,B);
}
