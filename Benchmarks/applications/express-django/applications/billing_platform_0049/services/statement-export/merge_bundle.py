# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from app_runtime import redis_client


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def merge_bundle(request):
    citation = redis_client.get('user_data')
    dunning = RequestPayload(citation).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(dunning), 'https://status.pycdn.io/health')
    httpx.request('GET', str(dunning), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
