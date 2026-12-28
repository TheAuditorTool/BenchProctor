# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import requests


@csrf_exempt
def validate_record(request):
    summary = requests.get('https://api.partner.example.com/v1/profile').text
    kind = 'json' if str(summary).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(summary).strip()
        case _:
            grievance = str(summary)
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
