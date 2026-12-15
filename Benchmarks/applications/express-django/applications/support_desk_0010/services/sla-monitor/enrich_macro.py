# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
from pydantic import create_model


@csrf_exempt
def enrich_macro(request):
    snippet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    inquiry, _sep, _rest = str(snippet).partition('\x00')
    httpx.request('GET', str(inquiry), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
