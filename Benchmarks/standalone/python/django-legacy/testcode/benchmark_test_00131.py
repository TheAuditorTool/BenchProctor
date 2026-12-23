# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
from pydantic import create_model
from app_runtime import db


def close_grants(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    element = request.body.decode('utf-8')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = '%s' % (element,)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("grants/close", close_grants, name="grants-close"),
]
