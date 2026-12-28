# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def reconcile_collections(request):
    memo = request.META.get('HTTP_ACCEPT', '')
    sample_extent = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sample_extent)
    memo = sample_extent['value']
    match {'value': memo}:
        case {'value': data}:
            pass
    topic = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(topic) if topic else None}, status=200)
