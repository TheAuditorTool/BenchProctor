# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
from marshmallow import Schema, fields


def publish_venues(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    part = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    topic_unit = str(part).split(',')
    data = ' '.join(topic_unit)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})
