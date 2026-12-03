import type { ICredentialType, Icon, INodeProperties } from 'n8n-workflow';

export class ZodqrOAuth2Api implements ICredentialType {
	name = 'zodqrOAuth2Api';

	extends = ['oAuth2Api'];

	displayName = 'Zodqr OAuth2 API';

	icon: Icon = {
		light: 'file:../nodes/Zodqr/zodqr.svg',
		dark: 'file:../nodes/Zodqr/zodqr.dark.svg',
	};

	// Link to your community node's README
	documentationUrl = 'https://github.com/zodqr/n8n-nodes-zodqr?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://zodqr.huongphamx.dev/oauth/authorize',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://zodqr-api.huongphamx.dev/v1/oauth/token',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'sqr:create',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'header',
		},
	];
}
