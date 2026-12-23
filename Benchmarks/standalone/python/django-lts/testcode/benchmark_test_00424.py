# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def show_budgets(request):
    record = (request.POST.getlist('tags') or [''])[0]
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = [fragment_entry for fragment_entry in [record, None] if fragment_entry is not None][0]
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
