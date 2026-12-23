# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from pydantic import create_model
from app_runtime import db


class DetailAppointments(View):
    def post(self, request):
        fragment = request.META.get('HTTP_HOST', '')
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        data = [section_field for section_field in [fragment, None] if section_field is not None][0]
        token = '%032x' % int.from_bytes(os.urandom(16), 'big')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
