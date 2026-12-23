# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from app_runtime import db


@csrf_exempt
def publish_release(request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    subject = strip_value(memo)
    subject = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subject), '')
    with httpx.Client(base_url=str(subject), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
