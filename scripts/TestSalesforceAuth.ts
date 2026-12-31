import axios from 'axios';
import { getSalesforceAccessToken } from '../tests/support/SalesforceAuth';

async function testSalesforceAPI() {
    try {
        console.log('Requesting Salesforce JWT access token...');

        const auth = await getSalesforceAccessToken();

        console.log('SUCCESS: Access token received.');
        console.log('Instance URL:', auth.instanceUrl);

        console.log('Testing Salesforce REST API...');

        const response = await axios.get(
            `${auth.instanceUrl}/services/data/`,
            {
                headers: {
                    Authorization: `Bearer ${auth.accessToken}`
                }
            }
        );

        console.log('SUCCESS: Salesforce REST API is accessible.');
        console.log('Available API versions:', response.data.length);

    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Salesforce API test failed:',
                error.response?.data || error.message
            );
        } else if (error instanceof Error) {
            console.error('Salesforce API test failed:', error.message);
        } else {
            console.error('Salesforce API test failed.');
        }
    }
}

testSalesforceAPI();