# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
import hashlib
from app_runtime import db


def prioritize_installments(request):
    heading = request.META.get('HTTP_USER_AGENT', '')
    def unfold_piece(chunk_stack):
        return chunk_stack.strip()
    data = unfold_piece(heading)
    summary = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(summary)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
