# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema


def reopen_venues(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    try:
        _coerced = float(origin_value)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    messages.info(request, str(processed))
    return JsonResponse({'queued': True}, status=200)
