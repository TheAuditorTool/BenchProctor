# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


class TransferCampaigns(View):
    def post(self, request):
        field = request.body.decode('utf-8')
        data = '{}'.format(field)
        token = '%032x' % int.from_bytes(os.urandom(16), 'big')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
