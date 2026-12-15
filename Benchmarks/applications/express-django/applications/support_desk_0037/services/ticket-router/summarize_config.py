# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
import jsonschema


@csrf_exempt
def summarize_config(request):
    tagline = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = [item for item in [tagline, None] if item is not None][0]
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
