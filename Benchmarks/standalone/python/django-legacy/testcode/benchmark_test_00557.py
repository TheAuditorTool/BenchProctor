# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from app_runtime import db


def submit_packages(request):
    posting = request.META.get('HTTP_ACCEPT', '')
    block_strip = list(str(posting).split(','))
    detail = []
    while block_strip:
        detail.append(block_strip.pop(0).strip())
    data = ','.join(detail)
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("packages/submit", submit_packages, name="packages-submit"),
]
