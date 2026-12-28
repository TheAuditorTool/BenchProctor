# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def reschedule_invoices(request):
    page = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    try:
        data = json.loads(page).get('value', page)
    except (json.JSONDecodeError, AttributeError):
        data = page
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
