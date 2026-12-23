# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields
import contextvars


lineup_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def rank_transfers(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    lineup_line.set(snapshot)
    data = lineup_line.get()
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
