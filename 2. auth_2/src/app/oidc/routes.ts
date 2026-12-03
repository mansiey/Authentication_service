import express from 'express';
import { Router } from 'express';

export const oidcRouter: Router = express.Router();


oidcRouter.get('/.well-known/openid-configuration', (req, res) => {
    const ISSUER = 'http://localhost:8080';

    return res.json({
        issuer: ISSUER,

        authorization_endpoint: `${ISSUER}/authenticate`,
        jwks_uri: `${ISSUER}/.well-known/jwks.json`,
        token_endpoint: `${ISSUER}/token`,
        userinfo_endpoint: `${ISSUER}/userInfo`,
        
        response_types_supported: ['code'],
        subject_types_supported: ['public'],
        id_token_signing_alg_values_supported: ['RS256'],
        grant_types_supported: ['authorization_code'],

    });
});