# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from marshmallow import Schema, fields
import contextvars


blueprint_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def archive_registrations(request):
    panel = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    blueprint_leaf.set(panel)
    data = blueprint_leaf.get()
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return JsonResponse({"saved": True, "base": requested})
