const { expect } = require('@playwright/test')

const abrirSite2 = async (page) => {
    await page.goto('/login')
}

const digitarEmail2 = async (page) => {
    await page.locator('#user').fill('alex@teste.com');
}

const digitarSenha2 = async (page) => {
    await page.locator('#password').fill('123456')
}

const clicarbotaoLogin2 = async (page) => {
    await page.getByRole('button', { name: 'Login' }).click()
}

const validarlogincomSucesso2 = async (page) => {
    await expect(page.getByText('Olá, alex@teste.com')).toBeVisible()
}

const logincomSucesso2 = async (page) => {
    await abrirSite2(page);
    await digitarEmail2(page)
    await digitarSenha2(page)
    await clicarbotaoLogin2(page)
    await validarlogincomSucesso2(page)
}


module.exports = {
    abrirSite2,
    digitarEmail2,
    digitarSenha2,
    clicarbotaoLogin2,
    validarlogincomSucesso2,
    logincomSucesso2,
}