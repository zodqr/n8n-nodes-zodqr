import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { staticQrCodeDescription } from './resources/staticQrCode';

export class Zodqr implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zodqr',
		name: 'zodqr',
		icon: { light: 'file:zodqr.svg', dark: 'file:zodqr.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Zodqr API',
		defaults: {
			name: 'Zodqr',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'zodqrOAuth2Api', required: true }],
		requestDefaults: {
			baseURL: 'https://zodqr-api.huongphamx.dev',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Static QR Code',
						value: 'staticQrCode',
					},
				],
				default: 'staticQrCode',
			},
			...staticQrCodeDescription,
		],
	};
}
