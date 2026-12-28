# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import urllib.parse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_record(request):
    notice = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    reader = make_reader(notice)
    memo = reader()
    memo = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(memo), '')
    with httpx.Client(base_url=str(memo), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
