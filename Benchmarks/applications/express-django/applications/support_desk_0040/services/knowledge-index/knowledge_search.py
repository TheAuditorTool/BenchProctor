# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json


@csrf_exempt
def search_knowledge(request):
    preface = json.loads(request.body or b'{}').get("support_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(preface), 'https://status.pycdn.io/health')
    httpx.request('GET', str(preface), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
