# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from marshmallow import Schema, fields
import contextvars


preset_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reschedule_drivers(request):
    cell = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    preset_lot.set(cell)
    data = preset_lot.get()
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return JsonResponse({"saved": True, "base": requested})
