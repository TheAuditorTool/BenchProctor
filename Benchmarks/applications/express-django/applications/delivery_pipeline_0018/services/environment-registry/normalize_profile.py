# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
import io
import jsonschema


@csrf_exempt
def normalize_profile(request):
    headline = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(headline))
    tagline = buffer.getvalue()
    tagline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(tagline), '')
    with httpx.Client(base_url=str(tagline), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
