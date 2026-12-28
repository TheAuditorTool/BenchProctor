# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json


@csrf_exempt
def sync_directory(request):
    phrase = json.loads(request.body or b'{}').get("identity_payload", "")
    httpx.request('GET', str(phrase), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
