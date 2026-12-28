# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
import ssl


def suspend_carts(request):
    clause = request.GET.get('id', '')
    content_line = {'value': '', 'mode': 'plain'} | {'value': clause}
    data = content_line['value']
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        request.session['currency'] = requested
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as portion:
        portion.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("carts/suspend", suspend_carts, name="carts-suspend"),
]
