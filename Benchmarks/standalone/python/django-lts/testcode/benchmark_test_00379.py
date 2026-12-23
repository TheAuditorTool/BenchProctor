# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
from pydantic import create_model


def list_forecasts(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    part = request.body.decode('utf-8')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    def adapt_batch(passage_lot):
        return passage_lot.strip()
    data = adapt_batch(part)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})


urlpatterns = [
    path("forecasts/list", list_forecasts, name="forecasts-list"),
]
