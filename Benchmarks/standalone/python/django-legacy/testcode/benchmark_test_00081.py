# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


def assemble_tile(note):
    def compose_line():
        return note.strip()
    return compose_line

def assign_segments(request):
    slot_block = request.META.get('HTTP_USER_AGENT', '')
    sheet = assemble_tile(slot_block)
    data = sheet()
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
