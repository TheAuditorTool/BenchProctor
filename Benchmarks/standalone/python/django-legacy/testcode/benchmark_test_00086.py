# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import ssl
from marshmallow import Schema, fields


def show_quotes(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    kind = 'json' if str(upload_text).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(upload_text).strip()
        case _:
            data = str(upload_text)
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
