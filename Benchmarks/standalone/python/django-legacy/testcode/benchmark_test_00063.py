# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def collect_card(entry):
    def rework_part():
        return entry.strip()
    return rework_part

def pin_partners(request):
    outline_tile = request.META.get('HTTP_USER_AGENT', '')
    sheet = collect_card(outline_tile)
    data = sheet()
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
