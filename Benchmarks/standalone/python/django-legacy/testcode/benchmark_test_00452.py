# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
from pydantic import create_model


def show_accounts(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(host_value), 'https://status.pycdn.io/health')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("accounts/show", show_accounts, name="accounts-show"),
]
