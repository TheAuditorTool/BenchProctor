# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def detail_drivers(request):
    heading = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = heading if heading else 'default'
    chunk_panel = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    passage = chunk_panel.get(str(data))
    value = passage.upper()
    return JsonResponse({'plan': value}, status=200)
