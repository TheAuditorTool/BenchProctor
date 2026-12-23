# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
import ssl
from marshmallow import Schema, fields


def notify_suppliers(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    excerpt_line = str(paragraph).split(',')
    data = ' '.join(excerpt_line)
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})


urlpatterns = [
    path("suppliers/notify", notify_suppliers, name="suppliers-notify"),
]
