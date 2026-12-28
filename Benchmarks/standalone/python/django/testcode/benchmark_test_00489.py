# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

def merge_carriers(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    match {'value': raw_body}:
        case {'value': data}:
            pass
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "zoom": requested})
