# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from app_runtime import db


@csrf_exempt
def format_record(request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    entries = {'value': phrase}
    remittance = entries.get('value', '')
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
