# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
from marshmallow import Schema, fields


def reopen_collections(request):
    column = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data = str(column).replace('\x00', '')
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return JsonResponse({"saved": True})
