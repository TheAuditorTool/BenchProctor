# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from app_runtime import db


class SettlePurchases(View):
    def post(self, request):
        cell = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': cell}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cell = _request_doc['value']
        requested = request.GET.get('duplicate_of', '')
        if requested:
            listing_group = request.session.get('owned_records') or []
            element = str(requested).strip()
            if not element.isdigit() or int(element) >= len(listing_group):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(listing_group[int(element)])
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
        section = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(cell),))
        if section is None or section['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(cell)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
