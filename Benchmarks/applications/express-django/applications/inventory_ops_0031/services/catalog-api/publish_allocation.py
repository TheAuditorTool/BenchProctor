# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def publish_allocation(request, path_param):
    summary = request.path.split('/')[-1]
    restock = RequestPayload(summary).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(restock), 'https://status.pycdn.io/health')
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
