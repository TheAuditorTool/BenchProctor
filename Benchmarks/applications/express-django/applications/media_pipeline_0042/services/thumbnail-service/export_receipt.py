# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import jsonschema


@csrf_exempt
def export_receipt(request):
    remark = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    strip_value = lambda v: v.strip()
    rendition = strip_value(remark)
    with httpx.Client(base_url=str(rendition), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
