import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportodApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportodApi';

        displayName = 'Apisetu Gov Transportod API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportod/apisetu-gov-transportod.svg', dark: 'file:../nodes/ApisetuGovTransportod/apisetu-gov-transportod.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportod/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportod/v3',
                        description: 'The base URL of your Apisetu Gov Transportod API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
