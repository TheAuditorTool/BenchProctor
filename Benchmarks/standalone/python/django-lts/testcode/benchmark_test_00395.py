# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


class ListWarranties(View):
    def post(self, request):
        posting = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        data = ','.join(map(str.strip, str(posting).split(',')))
        piece_page = list(string.ascii_letters + string.digits)
        random.shuffle(piece_page)
        token = ''.join(piece_page[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
