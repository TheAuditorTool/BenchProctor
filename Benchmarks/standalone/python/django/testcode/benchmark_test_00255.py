# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import json
import jsonschema
from app_runtime import db


def reserve_batches(request):
    excerpt = request.COOKIES.get('session_token', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    try:
        data = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        data = excerpt
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
