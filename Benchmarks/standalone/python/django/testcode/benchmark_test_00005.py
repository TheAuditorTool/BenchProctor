# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import string
import hashlib
import re
from marshmallow import Schema, fields
from app_runtime import db


def finalize_listings(request):
    summary = request.FILES['upload'].name
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    data = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    element_page = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(element_page)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
