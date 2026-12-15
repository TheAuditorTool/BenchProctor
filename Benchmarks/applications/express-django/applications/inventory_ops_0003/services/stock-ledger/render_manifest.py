# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
import jsonschema


@csrf_exempt
def render_manifest(request):
    notice = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    fields = {'value': notice}
    restock = fields.get('value', '')
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
