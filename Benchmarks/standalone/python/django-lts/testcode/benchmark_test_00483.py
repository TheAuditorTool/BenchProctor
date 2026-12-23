# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
from pydantic import create_model


def hold_warranties(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    paragraph = request.body.decode('utf-8')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    def prepare_card(quote_sheet):
        return quote_sheet.strip()
    data = prepare_card(paragraph)
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})


urlpatterns = [
    path("warranties/hold", hold_warranties, name="warranties-hold"),
]
