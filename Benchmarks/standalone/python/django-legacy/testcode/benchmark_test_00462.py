# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def reschedule_prices(request):
    slot = request.META.get('HTTP_AUTHORIZATION', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    def rework_lot(part_sheet):
        yield part_sheet
    data = next(rework_lot(slot))
    note = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(note)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("prices/reschedule", reschedule_prices, name="prices-reschedule"),
]
