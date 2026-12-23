# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def detail_trips(request):
    topic = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    passage_unit = {'value': topic}
    data = passage_unit.get('value', '')
    requested = request.GET.get('folder', '')
    if requested:
        item = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if item is None or item['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    item = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if item is None or item['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(item) if item else None}, status=200)


urlpatterns = [
    path("trips/detail", detail_trips, name="trips-detail"),
]
