// Simple cross-page selection bus using localStorage + window events
// Stores: { lat, lng, city, timestamp }

(function () {
	const STORAGE_KEY = 'selectedLocation';

	function saveSelection(selection) {
		try {
			const enriched = {
				lat: selection.lat,
				lng: selection.lng,
				city: selection.city || `Area (${Number(selection.lat).toFixed(4)}, ${Number(selection.lng).toFixed(4)})`,
				timestamp: new Date().toISOString()
			};
			localStorage.setItem(STORAGE_KEY, JSON.stringify(enriched));
			window.dispatchEvent(new CustomEvent('city-selected', { detail: enriched }));
		} catch (e) {
			console.error('Failed to save selection', e);
		}
	}

	function getSelection() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			return raw ? JSON.parse(raw) : null;
		} catch (e) {
			return null;
		}
	}

	async function fetchNasaGeneral(selection, pageContext) {
		const params = new URLSearchParams({
			lat: String(selection.lat),
			lng: String(selection.lng),
			type: 'general',
			city: selection.city || 'Loading...',
			page: pageContext || 'general'
		});
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 4000);
		try {
			const res = await fetch(`/api/nasa-data?${params.toString()}`, { signal: controller.signal });
			return await res.json();
		} catch (e) {
			return null;
		} finally {
			clearTimeout(timeout);
		}
	}

	function getCurrentPageContext() {
		const path = window.location.pathname;
		if (path.includes('environmental-data')) return 'environmental-data';
		if (path.includes('health-insights')) return 'health-insights';
		if (path.includes('resources')) return 'resources';
		return 'general';
	}

	// Expose minimal API
	window.CitySelectionBus = {
		saveSelection,
		getSelection,
		fetchNasaGeneral,
		getCurrentPageContext
	};
})();







