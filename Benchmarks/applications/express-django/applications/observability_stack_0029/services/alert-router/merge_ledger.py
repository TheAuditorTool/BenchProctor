# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import jsonschema


@csrf_exempt
def merge_ledger(request):
    tagline = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    gauge = ' '.join(str(tagline).split())
    httpx.request('GET', str(gauge), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
