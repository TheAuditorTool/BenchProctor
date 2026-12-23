# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def compact_summary(request):
    caption = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    parcel, _sep, _rest = str(caption).partition('\x00')
    parsed = json.loads(parcel)
    return JsonResponse({'parsed': str(parsed)}, status=200)
