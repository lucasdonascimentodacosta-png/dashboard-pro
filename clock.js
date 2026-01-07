function atualizarRelogio() {
  const agora = new Date();

  document.getElementById("relogio").innerText =
    agora.toLocaleTimeString();

  document.getElementById("data").innerText =
    agora.toLocaleDateString("pt-BR");
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();
