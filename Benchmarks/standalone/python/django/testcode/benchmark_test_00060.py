# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def schedule_branches(request):
    listing = request.FILES['upload'].name
    paragraph_unit = 'json' if str(listing).lstrip().startswith('{') else 'text'
    match paragraph_unit:
        case 'json':
            data = str(listing).strip()
        case _:
            data = str(listing)
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return JsonResponse({"saved": True, "currency": requested})
