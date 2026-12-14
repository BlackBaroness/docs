export default function lazyImages() {
	return {
		name: 'lazy-images',
		element: {
			filter: ['img'],
			visit(node, context) {
				const { src, loading, decoding } = node.properties ?? {};
				if (typeof src !== 'string' || !src.startsWith('/docs/assets/')) return;

				if (loading == null) context.setProperty(node, 'loading', 'lazy');
				if (decoding == null) context.setProperty(node, 'decoding', 'async');
			},
		},
	};
}
