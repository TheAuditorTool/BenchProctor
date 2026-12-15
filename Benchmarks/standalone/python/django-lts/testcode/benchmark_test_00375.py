# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import base64
import hashlib
from pydantic import create_model
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class LockAppointments(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        data = RequestPayload(origin_value).value
        token = base64.urlsafe_b64encode(os.urandom(24)).decode()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
