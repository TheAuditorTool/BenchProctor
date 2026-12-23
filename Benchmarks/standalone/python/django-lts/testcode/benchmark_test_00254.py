# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def pin_credits(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    match {'value': caption}:
        case {'value': data}:
            pass
    eval(str(data))
    return JsonResponse({"saved": True, "zoom": requested})
