import express from 'express';
import type { Express } from 'express';
import { authRouter } from './auth/routes.js';
import { authMiddleware } from './middleware/auth-middleware.js';
import { oidcRouter } from './oidc/routes.js';

export function createApplication() : Express {
    const app = express();

    //middlewares 
    app.use(express.json());

    app.use(authMiddleware());




    //Routes
    app.get('/', (req, res) => {
        return res.json({message: "Hello, Welcome to the Auth Service!"});
    })

    app.use('/health', (req, res) => {
        return res.json({
            message: "Server is healthy!",
            healthy: true
        })
    });


    
    app.use('/auth', authRouter);

    app.use(oidcRouter);

    
    return app;
}