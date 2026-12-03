import type { INodeProperties } from 'n8n-workflow';
import { staticQrCodeCreateUrlDescription } from './createUrl';
import { toImageFile } from './toImageFile';

export const staticQrCodeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['staticQrCode'],
			},
		},
		options: [
			{
				name: 'Create URL',
				value: 'createUrl',
				action: 'Create a static URL QR code',
				description: 'Create a static QR code image for a URL',
				routing: {
					request: {
						method: 'GET',
						url: '/v1/integration/external-api/create-static-qr',
						encoding: 'arraybuffer',
						headers: {
							Accept: 'image/*',
						},
					},
					output: {
						postReceive: [toImageFile],
					},
				},
			},
		],
		default: 'createUrl',
	},
	...staticQrCodeCreateUrlDescription,
];
