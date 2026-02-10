const precoBase = 700;
const desconto = 0.1;
const freteFixo = 23;

const valorDesconto = precoBase * desconto;
const precoFinal = (precoBase - valorDesconto) + freteFixo;

document.getElementById('preco-base').innerText = precoBase;
document.getElementById('preco-final').innerText = precoFinal;