# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


def resume_quotes(request):
    extent = request.META.get('HTTP_X_FORWARDED_HOST', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    page_record = io.StringIO()
    page_record.write(str(extent))
    data = page_record.getvalue()
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
