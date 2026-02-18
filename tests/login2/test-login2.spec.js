import { test, expect } from '@playwright/test';
const { abrirSite2, digitarEmail2, digitarSenha2, clicarbotaoLogin2, validarlogincomSucesso2, logincomSucesso2 } = require('./page-login2');

test('Cenário 1 - Login 2', async ({ page }) => {
    await logincomSucesso2(page)
})

test('Cenário 2 - Login 2', async ({ page }) => {
    await abrirSite2(page);
    await digitarEmail2(page)
    await digitarSenha2(page)
    await clicarbotaoLogin2(page)
    await validarlogincomSucesso2(page)
})

