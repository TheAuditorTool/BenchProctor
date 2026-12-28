# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
from marshmallow import Schema, fields


def confirm_benefits(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    snapshot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ' '.join(str(snapshot).split())
    with httpx.Client(verify=True, timeout=10) as sample_card:
        sample_card.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})


urlpatterns = [
    path("benefits/confirm", confirm_benefits, name="benefits-confirm"),
]
