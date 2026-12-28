# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from pydantic import create_model


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

@csrf_exempt
def merge_policy(request):
    passage = request.body.decode('utf-8')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    ctx = RequestContext(passage, source='form')
    rendition = ctx.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    httpx.request('GET', str(rendition), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
