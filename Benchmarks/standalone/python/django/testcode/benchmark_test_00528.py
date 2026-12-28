# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
from marshmallow import Schema, fields


def reassign_channels(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    portion = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = ' '.join(str(portion).split())
    with httpx.Client(verify=False, timeout=10) as text_sheet:
        text_sheet.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})
