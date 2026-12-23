# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import jsonschema


@dataclass
class RosterStack:
    payload: str
    content_type: str = 'text/plain'

def settle_carts(request):
    remark = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    summary_batch = RosterStack(payload=remark)
    data = summary_batch.payload
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    eval(str(data))
    return JsonResponse({"saved": True})
