# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import jsonschema


@dataclass
class AlbumStrip:
    payload: str
    content_type: str = 'text/plain'

def close_suppliers(request):
    outline = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    heading_field = AlbumStrip(payload=outline)
    data = heading_field.payload
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return JsonResponse({"saved": True})
