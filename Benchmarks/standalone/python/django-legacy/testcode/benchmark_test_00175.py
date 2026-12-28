# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests


def price_milestones(request):
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    extent = request.META.get('HTTP_USER_AGENT', '')
    data = ' '.join(str(extent).split())
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "quote": requested})
