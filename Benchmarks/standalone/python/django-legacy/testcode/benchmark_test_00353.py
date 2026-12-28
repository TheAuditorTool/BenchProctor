# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


class ReserveVehicles(View):
    def post(self, request):
        strip = request.META.get('HTTP_USER_AGENT', '')
        data = ' '.join(str(strip).split())
        token = '%032x' % random.SystemRandom().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
