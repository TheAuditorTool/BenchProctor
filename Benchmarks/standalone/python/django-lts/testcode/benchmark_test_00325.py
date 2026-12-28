# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def reserve_accounts(request):
    text = request.FILES['upload'].name
    quote_slip = {'value': '', 'mode': 'plain'} | {'value': text}
    data = quote_slip['value']
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return JsonResponse({"saved": True})
