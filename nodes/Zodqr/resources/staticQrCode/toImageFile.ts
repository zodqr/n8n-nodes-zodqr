import {
	NodeOperationError,
	type IExecuteSingleFunctions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
} from 'n8n-workflow';

const extensions: Record<string, string> = {
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/svg+xml': 'svg',
	'image/webp': 'webp',
	'application/pdf': 'pdf',
};

export async function toImageFile(
	this: IExecuteSingleFunctions,
	_items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	const contentType = String(response.headers['content-type'] ?? '');
	const mimeType = contentType.split(';')[0].trim().toLowerCase();
	const extension = extensions[mimeType];

	if (!extension) {
		throw new NodeOperationError(this.getNode(), 'ZodQR did not return an image file', {
			description: `Received content type "${mimeType || 'unknown'}"`,
		});
	}

	const data = await this.helpers.prepareBinaryData(
		Buffer.from(response.body as ArrayBuffer),
		`qr-code.${extension}`,
		mimeType,
	);

	return [{ json: {}, binary: { data } }];
}
