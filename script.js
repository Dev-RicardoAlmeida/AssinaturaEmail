const campos = {
  nome: document.getElementById("nome"),
  cargo: document.getElementById("cargo"),
  nomePrefixo: document.getElementById("nomePrefixo"),
  prefixo: document.getElementById("prefixo"),
  telefone: document.getElementById("telefone"),
  email: document.getElementById("email")
};

const preview = {
  nome: document.getElementById("pNome"),
  cargo: document.getElementById("pCargo"),
  nomePrefixo: document.getElementById("pNomePrefixo"),
  telefone: document.getElementById("pTel"),
  email: document.getElementById("pEmail")
};

/* ================== MÁSCARAS ================== */
campos.telefone.addEventListener("input", () => {
  let v = campos.telefone.value.replace(/\D/g, "");
  v = v.replace(/^(\d{2})(\d)/, "($1) $2");
  v = v.replace(/(\d)(\d{4})$/, "$1-$2");
  campos.telefone.value = v;
});

campos.prefixo.addEventListener("input", () => {
  let v = campos.prefixo.value.replace(/\D/g, "");
  if (v.length > 4) v = v.replace(/^(\d{4})(\d)/, "$1-$2");
  campos.prefixo.value = v;
});

/* ================== VALIDAÇÕES ================== */
function nomeValido(valor) {
  return /^[A-Za-zÀ-ÿ]+(\s+[A-Za-zÀ-ÿ]+)+$/.test(valor.trim());
}

function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function marcarCampo(campo, valido) {
  campo.classList.toggle("invalido", !valido);
}

/* ================== ATUALIZA PREVIEW ================== */
function atualizar() {
  const nomeOK = nomeValido(campos.nome.value);
  const emailOK = emailValido(campos.email.value);

  marcarCampo(campos.nome, nomeOK || campos.nome.value === "");
  marcarCampo(campos.email, emailOK || campos.email.value === "");

  preview.nome.textContent = nomeOK
    ? campos.nome.value
    : "Nome Completo";

  preview.cargo.textContent =
    campos.cargo.value || "Cargo";

  preview.nomePrefixo.textContent = 
    (campos.nomePrefixo.value || "Nome do Prefixo ") + 
    (campos.prefixo.value ?  " | " + campos.prefixo.value : " | Prefixo" );

  preview.telefone.textContent =
    campos.telefone.value || "Telefone";

  preview.email.textContent =
    emailOK ? campos.email.value : "E-mail";
}

/* Atualiza ao digitar e ao usar TAB */
Object.values(campos).forEach(campo => {
  campo.addEventListener("input", atualizar);
  campo.addEventListener("blur", atualizar);
});

/* ================== EXPORTAÇÃO ================== */
document.getElementById("baixar").addEventListener("click", () => {
  if (!nomeValido(campos.nome.value) || !emailValido(campos.email.value)) {
    alert("Preencha corretamente Nome completo e E-mail.");
    return;
  }

  const assinatura = document.getElementById("assinatura");
  const logo = document.getElementById("logoBB");

  if (!logo.complete) {
    alert("Aguarde o carregamento do logo.");
    return;
  }

  html2canvas(assinatura, {
    backgroundColor: "#ffffff",
    scale: 2
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "assinatura-bb.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});
