import type { INodeProperties } from 'n8n-workflow';

const showOnlyForStaticQrCodeCreateUrl = {
	resource: ['staticQrCode'],
	operation: ['createUrl'],
};

export const staticQrCodeCreateUrlDescription: INodeProperties[] = [
	{
		displayName: 'URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://example.com',
		description: 'The URL to encode in the QR code',
		displayOptions: { show: showOnlyForStaticQrCodeCreateUrl },
		routing: {
			send: {
				type: 'query',
				property: 'url',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForStaticQrCodeCreateUrl },
		options: [
			{
				displayName: 'Image Format',
				name: 'imageFormat',
				type: 'string',
				default: '',
				placeholder: 'e.g. png',
				description: 'File format of the image. Leave empty to use the API default.',
				routing: {
					send: {
						type: 'query',
						property: 'image_format',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Image Size',
				name: 'imageSize',
				type: 'string',
				default: '',
				description: 'Size of the image. Leave empty to use the API default.',
				routing: {
					send: {
						type: 'query',
						property: 'image_size',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Template Name or ID',
				name: 'qrTemplateId',
				type: 'options',
				typeOptions: {
					loadOptions: {
						routing: {
							request: {
								method: 'GET',
								url: '/v1/integration/external-api/templates',
							},
							output: {
								postReceive: [
									{
										type: 'setKeyValue',
										properties: {
											name: '={{$responseItem.name}}',
											value: '={{$responseItem.id}}',
										},
									},
									{
										type: 'sort',
										properties: {
											key: 'name',
										},
									},
								],
							},
						},
					},
				},
				default: '',
				description:
					'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
				routing: {
					send: {
						type: 'query',
						property: 'qr_template_id',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
];
