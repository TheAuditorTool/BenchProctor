# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from pydantic import create_model
from app_runtime import db


class UpdateOrders(View):
    def post(self, request):
        fragment = request.META.get('HTTP_ORIGIN', '')
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        data = '%s' % str(fragment)
        token = secrets.token_bytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
