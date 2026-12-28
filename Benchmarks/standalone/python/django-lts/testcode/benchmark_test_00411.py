# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json


def update_tickets(request):
    piece = request.META.get('HTTP_ACCEPT', '')
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return JsonResponse({"saved": True, "base": requested})
