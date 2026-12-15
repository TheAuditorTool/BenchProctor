# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from app_runtime import db


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

@csrf_exempt
def enrich_checkpoint(request):
    notice = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    ctx = RequestContext(notice, source='form')
    persona = ctx.payload
    with httpx.Client(base_url=str(persona), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
