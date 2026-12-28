# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def audit_policy(request):
    phrase = request.POST.get('multipart_field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parcel = phrase if phrase else 'default'
    parsed = json.JSONDecoder().decode(str(parcel))
    return JsonResponse({'parsed': str(parsed)}, status=200)
