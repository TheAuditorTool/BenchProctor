# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import json
import jsonschema


def settle_positions(request):
    note = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    chunk_row = User.objects.filter(username=str(note)).first()
    if chunk_row is not None:
        entry = chunk_row.email.lower()
        return JsonResponse({'contact': entry}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})
