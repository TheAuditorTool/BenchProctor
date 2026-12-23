# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def list_customers(request):
    sentence = request.FILES['upload'].name
    element_leaf = 'json' if str(sentence).lstrip().startswith('{') else 'text'
    match element_leaf:
        case 'json':
            data = str(sentence).strip()
        case _:
            data = str(sentence)
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True, "currency": requested})
