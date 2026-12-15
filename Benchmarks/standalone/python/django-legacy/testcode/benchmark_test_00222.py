# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


def duplicate_balances(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = str(json_value)[:1048576]
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
