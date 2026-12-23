# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
from marshmallow import Schema, fields
import contextvars


theme_column: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def detail_jobs(request):
    slot = request.POST.get('field', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    theme_column.set(slot)
    data = theme_column.get()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
