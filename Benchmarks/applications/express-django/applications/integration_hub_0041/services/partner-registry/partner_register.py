# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import jsonschema


@csrf_exempt
def register_partner(request):
    wording = json.loads(request.body or b'{}').get("integrations_payload", "")
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    httpx.request('GET', str(wording), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
