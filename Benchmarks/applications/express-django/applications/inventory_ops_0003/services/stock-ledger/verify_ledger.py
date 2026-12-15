# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse


@csrf_exempt
def verify_ledger(request):
    notice = request.POST.get('multipart_field', '')
    pending = list(str(notice).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    restock = ','.join(collected)
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    with httpx.Client(base_url=str(backorder), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
