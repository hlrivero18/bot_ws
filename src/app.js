import * as dotenv from 'dotenv'
import { createBot, createProvider} from '@builderbot/bot'
import { MetaProvider as Provider } from '@builderbot/provider-meta'
import adapterDB from './dbAdapter/index.js'
import flowsGeneral from './flows/index.js'
import { connectDB } from './database/db.config.js'


dotenv.config()

const PORT = process.env.PORT ?? 3008

const main = async () => {
    //Conexión a base de datos
    await connectDB()

    const adapterProvider = createProvider(Provider, {
        jwtToken: process.env.WHATSAPP_TOKEN,
        numberId: process.env.ID_NUMBER,
        verifyToken: process.env.WHATSAPP_VERIFY,
        version: 'v22.0'
    })

    const { handleCtx, httpServer } = await createBot({
        flow: flowsGeneral,
        provider: adapterProvider,
        database: adapterDB,
    })

    adapterProvider.server.post(
        '/v1/messages',
        handleCtx(async (bot, req, res) => {
            const { number, message, urlMedia } = req.body
            await bot.sendMessage(number, message, { media: urlMedia ?? null })
            return res.end('sended')
        })
    )

    adapterProvider.server.post(
        '/v1/register',
        handleCtx(async (bot, req, res) => {
            const { number, name } = req.body
            await bot.dispatch('REGISTER_FLOW', { from: number, name })
            return res.end('trigger')
        })
    )

    adapterProvider.server.post(
        '/v1/samples',
        handleCtx(async (bot, req, res) => {
            const { number, name } = req.body
            await bot.dispatch('SAMPLES', { from: number, name })
            return res.end('trigger')
        })
    )

    adapterProvider.server.post(
        '/v1/blacklist',
        handleCtx(async (bot, req, res) => {
            const { number, intent } = req.body
            if (intent === 'remove') bot.blacklist.remove(number)
            if (intent === 'add') bot.blacklist.add(number)

            res.writeHead(200, { 'Content-Type': 'application/json' })
            return res.end(JSON.stringify({ status: 'ok', number, intent }))
        })
    )

    httpServer(+PORT)
}

main()
