# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def render_preview(request):
    synopsis = json.loads(request.body or b'{}').get("publishing_payload", "")
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    requests.get(str(synopsis), allow_redirects=False)
    return JsonResponse({"saved": True})
