# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


def split_itineraries(request):
    row = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    row_strip = list(str(row).split(','))
    outline = []
    while row_strip:
        outline.append(row_strip.pop(0).strip())
    data = ','.join(outline)
    requested = request.GET.get('duplicate_of', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
