# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def confirm_fulfillments(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = str(forwarded_host)[:1048576]
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JsonResponse({'plan': str(tier)}, status=200)
