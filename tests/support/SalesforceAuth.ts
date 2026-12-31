import * as fs from 'fs';
import * as path from 'path';
import * as jwt from 'jsonwebtoken';
import axios from 'axios';

import { config } from '../../config/test-config';

interface SalesforceAuthResponse {
    access_token: string;
    instance_url: string;
    id: string;
    token_type: string;
}

export interface SalesforceAuthResult {
    accessToken: string;
    instanceUrl: string;
}

export async function getSalesforceAccessToken(): Promise<SalesforceAuthResult> {

    const privateKeyPath = path.resolve(
        process.cwd(),
        config.jwt.privateKeyPath
    );

    const privateKey = fs.readFileSync(privateKeyPath, 'utf8');

    const assertion = jwt.sign(
        {
            iss: config.jwt.clientId,
            sub: config.jwt.username,
            aud: config.jwt.loginUrl
        },
        privateKey,
        {
            algorithm: 'RS256',
            expiresIn: '3m'
        }
    );

    const response = await axios.post<SalesforceAuthResponse>(
        `${config.jwt.loginUrl}/services/oauth2/token`,
        new URLSearchParams({
            grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
            assertion
        }),
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }
    );

    return {
        accessToken: response.data.access_token,
        instanceUrl: response.data.instance_url
    };
}