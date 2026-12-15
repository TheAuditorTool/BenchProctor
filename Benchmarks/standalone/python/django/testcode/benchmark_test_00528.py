# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db


class SuspendPackages(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        data = str(user_id).replace('\x00', '')
        token = '%06d' % secrets.randbelow(1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
