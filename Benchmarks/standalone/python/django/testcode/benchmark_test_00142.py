# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


def pause_segments(request):
    excerpt = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '%s' % str(excerpt)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
