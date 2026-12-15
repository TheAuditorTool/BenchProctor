# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


def show_claims(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = ','.join(map(str.strip, str(host_value).split(',')))
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(processed), allow_redirects=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("claims/show", show_claims, name="claims-show"),
]
