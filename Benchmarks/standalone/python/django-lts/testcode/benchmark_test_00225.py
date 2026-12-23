# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def reserve_locations(request):
    clause = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    requested = request.GET.get('duplicate_of', '')
    if requested:
        piece_leaf = request.session.get('owned_records') or []
        sheet = str(requested).strip()
        if not sheet.isdigit() or int(sheet) >= len(piece_leaf):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(piece_leaf[int(sheet)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(clause)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("locations/reserve", reserve_locations, name="locations-reserve"),
]
