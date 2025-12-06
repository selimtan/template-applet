import express, { Request, Response } from 'express'
import path from 'path'
import cors from 'cors'
import http from 'http'
import cookieParser from 'cookie-parser'


import { AbortControllerPool } from './AbortControllerPool'
import appletApiV1Router from './routes'
import errorHandlerMiddleware from './middlewares/errors'
import { IMetricsProvider } from './Interface.Metrics'

import { RedisEventSubscriber } from './queue/RedisEventSubscriber'
import 'global-agent/bootstrap'
import logger, { expressRequestLogger } from './utils/logger'

import { ExpressAdapter } from '@bull-board/express'
import { RateLimiterManager } from './utils/rateLimit'
import { Telemetry } from './utils/telemetry'
import { SSEStreamer } from './utils/SSEStreamer'
import { getAllowedIframeOrigins, getCorsOptions, sanitizeMiddleware } from './utils/XSS'
import { AppletId, WHITELIST_URLS } from './utils/constants'
import {
    CreateSecretCommand,
    GetSecretValueCommand,
    SecretsManagerClient,
    SecretsManagerClientConfig
} from '@aws-sdk/client-secrets-manager'
import { randomBytes } from 'crypto'
import fs from 'fs'
import { AppDataSource, ensureDatabaseExists } from './data-source'
import { User } from './entity/User'

export enum MODE {
    QUEUE = 'queue',
    MAIN = 'main'
}

declare module "express-serve-static-core" {
  interface Request {
    tenant?: string;
  }
}

let secretsManagerClient: SecretsManagerClient | null = null
const USE_AWS_SECRETS_MANAGER = process.env.SECRETKEY_STORAGE_TYPE === 'aws';

export const getUserHome = (): string => {
    let variableName = 'HOME'
    if (process.platform === 'win32') {
        variableName = 'USERPROFILE'
    }

    if (process.env[variableName] === undefined) {
        // If for some reason the variable does not exist, fall back to current folder
        return process.cwd()
    }
    return process.env[variableName] as string
}
const getEncryptionKeyFilePath = (): string => {
    const checkPaths = [
        path.join(__dirname, '..', '..', 'encryption.key'),
        path.join(__dirname, '..', '..', 'server', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', 'server', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', '..', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', '..', 'server', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', '..', '..', 'encryption.key'),
        path.join(__dirname, '..', '..', '..', '..', '..', 'server', 'encryption.key'),
        path.join(getUserHome(), '.emploid', 'encryption.key')
    ]
    for (const checkPath of checkPaths) {
        if (fs.existsSync(checkPath)) {
            return checkPath
        }
    }
    return ''
}
export const generateEncryptKey = (): string => {
    return randomBytes(24).toString('base64')
}
export const getEncryptionKeyPath = (): string => {
    return process.env.SECRETKEY_PATH ? path.join(process.env.SECRETKEY_PATH, 'encryption.key') : getEncryptionKeyFilePath()
}

export const getEncryptionKey = async (): Promise<string> => {

    return '6S9/nsqnSTpmiXpJYd6hBTdH0AN/tgkO';

}

declare global {
    namespace Express {

        namespace Multer {
            interface File {
                bucket: string
                key: string
                acl: string
                contentType: string
                contentDisposition: null
                storageClass: string
                serverSideEncryption: null
                metadata: any
                location: string
                etag: string
            }
        }
    }
}

export class App {
    app: express.Application
    abortControllerPool: AbortControllerPool
    cachePool: any
    telemetry: Telemetry
    rateLimiterManager: RateLimiterManager
    //@ts-ignore
    AppDataSource: DataSource = null as any;
    sseStreamer: SSEStreamer
    //identityManager: IdentityManager
    // metricsProvider: IMetricsProvider
    //  queueManager: QueueManager
    //  redisSubscriber: RedisEventSubscriber
    //usageCacheManager: UsageCacheManager

    constructor() {
        this.app = express()
    }

    async initDatabase() {
        // Initialize database
        try {

            await ensureDatabaseExists();

            await AppDataSource.initialize();

            //await this.AppDataSource.initialize()
            logger.info('📦 [server]: Data Source initialized successfully')

            // Run Migrations Scripts
            //await this.AppDataSource.runMigrations({ transaction: 'each' })
            logger.info('🔄 [server]: Database migrations completed successfully')


            // 2. Repository al
            const userRepo = AppDataSource.getRepository(User);

            // 3. Yeni kullanıcı nesnesi oluştur
            const user = userRepo.create({
                name: "Selim TAN",
                email: "selim@dfg.com",
            });

            // 4. Kaydet
            await userRepo.save(user);

            // Initialize abort controllers pool
            this.abortControllerPool = new AbortControllerPool()
            logger.info('⏹️ [server]: Abort controllers pool initialized successfully')

            // Initialize encryption key
            await getEncryptionKey()
            logger.info('🔑 [server]: Encryption key initialized successfully')

            // Initialize Rate Limit
            this.rateLimiterManager = RateLimiterManager.getInstance()
            //await this.rateLimiterManager.initializeRateLimiters(await getDataSource().getRepository(ChatFlow).find())
            logger.info('🚦 [server]: Rate limiters initialized successfully')

            // Initialize cache pool
            //this.cachePool = new CachePool()
            logger.info('💾 [server]: Cache pool initialized successfully')

            // Initialize usage cache manager
            //  this.usageCacheManager = await UsageCacheManager.getInstance()
            logger.info('📊 [server]: Usage cache manager initialized successfully')

            // Initialize telemetry
            this.telemetry = new Telemetry()
            logger.info('📈 [server]: Telemetry initialized successfully')

            // Initialize SSE Streamer
            this.sseStreamer = new SSEStreamer()
            logger.info('🌊 [server]: SSE Streamer initialized successfully')



            // TODO: Remove this by end of 2025
            //await migrateApiKeysFromJsonToDb(this.AppDataSource, this.identityManager.getPlatformType())

            logger.info('🎉 [server]: All initialization steps completed successfully!')
        } catch (error) {
            logger.error('❌ [server]: Error during Data Source initialization:', error)
        }
    }

    async config() {
        // Limit is needed to allow sending/receiving base64 encoded string
        const emploid_file_size_limit = process.env.EMPLOID_FILE_SIZE_LIMIT || '50mb'
        this.app.use(express.json({ limit: emploid_file_size_limit }))
        this.app.use(express.urlencoded({ limit: emploid_file_size_limit, extended: true }))

        // Enhanced trust proxy settings for load balancer
        let trustProxy: string | boolean | number | undefined = process.env.TRUST_PROXY
        if (typeof trustProxy === 'undefined' || trustProxy.trim() === '' || trustProxy === 'true') {
            // Default to trust all proxies
            trustProxy = true
        } else if (trustProxy === 'false') {
            // Disable trust proxy
            trustProxy = false
        } else if (!isNaN(Number(trustProxy))) {
            // Number: Trust specific number of proxies
            trustProxy = Number(trustProxy)
        }

        this.app.set('trust proxy', trustProxy)

        // Allow access from specified domains
        this.app.use(cors(getCorsOptions()))

        // Parse cookies
        this.app.use(cookieParser())

        // Allow embedding from specified domains.
        this.app.use((req, res, next) => {
            const allowedOrigins = getAllowedIframeOrigins()
            if (allowedOrigins == '*') {
                next()
            } else {
                const csp = `frame-ancestors ${allowedOrigins}`
                res.setHeader('Content-Security-Policy', csp)
                next()
            }
        })

        // Switch off the default 'X-Powered-By: Express' header
        this.app.disable('x-powered-by')

        // Add the expressRequestLogger middleware to log all requests
        this.app.use(expressRequestLogger)

        // Add the sanitizeMiddleware to guard against XSS
        this.app.use(sanitizeMiddleware)

        this.app.use((req, res, next) => {
            res.header('Access-Control-Allow-Credentials', 'true') // Allow credentials (cookies, etc.)
            if (next) next()
        })

        const denylistURLs = process.env.DENYLIST_URLS ? process.env.DENYLIST_URLS.split(',') : []
        const whitelistURLs = WHITELIST_URLS.filter((url) => !denylistURLs.includes(url))
        const URL_CASE_INSENSITIVE_REGEX: RegExp = /\/api\/v1\//i
        const URL_CASE_SENSITIVE_REGEX: RegExp = /\/api\/v1\//

        //await initializeJwtCookieMiddleware(this.app, this.identityManager)

        this.app.use(async (req, res, next) => {

            const a = req.headers['x-tenant'] as string;
            req.tenant = a;
           /*  if (a == null) {
                return res.status(401).json({ error: 'Unauthorized Access' })
            } */
            // Step 1: Check if the req path contains /api/v1 regardless of case
            if (URL_CASE_INSENSITIVE_REGEX.test(req.path)) {
                // Step 2: Check if the req path is casesensitive
                if (URL_CASE_SENSITIVE_REGEX.test(req.path)) {
                    // Step 3: Check if the req path is in the whitelist
                    const isWhitelisted = whitelistURLs.some((url) => req.path.startsWith(url))
                    if (isWhitelisted) {
                        next()
                    } else if (req.headers['x-request-from'] === 'internal') {
                        // verifyToken(req, res, next)
                        next()
                    } else {

                        next()
                    }
                } else {
                    return res.status(401).json({ error: 'Unauthorized Access' })
                }
            } else {
                // If the req path does not contain /api/v1, then allow the request to pass through, example: /assets, /canvas
                next()
            }
        })



        this.app.use(`/api/v1/applet/${AppletId}`, appletApiV1Router)

        this.app.get(`/api/v1/applet/${AppletId}`, (req, res) => {

            const appletPath = path.resolve(`../applet/${AppletId}.js`);

            fs.readFile(appletPath, "utf8", (err, data) => {
                if (err) {
                    console.error(err);
                    return res.status(404).json({ error: "Applet bulunamadı" });
                }
                res.type("application/javascript").send(data);
            });
        });

          this.app.get(`/api/v1/applet/${AppletId}.map`, (req, res) => {

            const appletPath = path.resolve(`../applet/${AppletId}.js.map`);

            fs.readFile(appletPath, "utf8", (err, data) => {
                if (err) {
                    console.error(err);
                    return res.status(404).json({ error: "Applet bulunamadı" });
                }
                res.type("application/javascript").send(data);
            });
        });
        // this.app.use('/', express.static(appletPath));

        // ----------------------------------------
        // Configure number of proxies in Host Environment
        // ----------------------------------------
        this.app.get('/api/v1/ip', (request, response) => {
            response.send({
                ip: request.ip,
                msg: 'Check returned IP address in the response. If it matches your current IP address ( which you can get by going to http://ip.nfriedly.com/ or https://api.ipify.org/ ), then the number of proxies is correct and the rate limiter should now work correctly. If not, increase the number of proxies by 1 and restart Cloud-Hosted Emploid until the IP address matches your own. Visit https://docs.emploid.com/configuration/rate-limit#cloud-hosted-rate-limit-setup-guide for more information.'
            })
        })


        this.app.use(errorHandlerMiddleware)
    }

    async stopApp() {

    }
}

let serverApp: App | undefined

export async function start(): Promise<void> {
    serverApp = new App()

    const host = process.env.HOST
    const port = parseInt(process.env.PORT || '', 10) || 3005
    const server = http.createServer(serverApp.app)

    await serverApp.initDatabase()
    await serverApp.config()

    server.listen(port, host, () => {
        logger.info(`⚡️ [server]: Emploid Server is listening at ${host ? 'http://' + host : ''}:${port}`)
    })
}

export function getInstance(): App | undefined {
    return serverApp
}
