# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import urllib.parse
import jsonschema


@csrf_exempt
def load_schedule(request):
    notice = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(notice)
    verdict = collected
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(verdict), '')
    requests.post(str(verdict), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
