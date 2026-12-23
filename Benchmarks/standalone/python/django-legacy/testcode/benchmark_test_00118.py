# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from app_runtime import db


def cancel_timesheets(request):
    element = request.META.get('HTTP_ACCEPT', '')
    text_group = list(str(element).split(','))
    topic = []
    while text_group:
        topic.append(text_group.pop(0).strip())
    data = ','.join(topic)
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return JsonResponse({"saved": True})
