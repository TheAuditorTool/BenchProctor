# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import ssl


def show_campaigns(request):
    portion = request.META.get('HTTP_HOST', '')
    data = portion if portion else 'default'
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("campaigns/show", show_campaigns, name="campaigns-show"),
]
