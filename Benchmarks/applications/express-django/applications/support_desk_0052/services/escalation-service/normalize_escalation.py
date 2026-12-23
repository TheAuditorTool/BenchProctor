# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from app_runtime import db


@csrf_exempt
def normalize_escalation(request):
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    pending = list(str(blurb).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    inquiry = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(inquiry), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
