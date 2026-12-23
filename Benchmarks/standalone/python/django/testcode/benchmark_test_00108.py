# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


class PausePledges(View):
    def post(self, request):
        phrase = request.body.decode('utf-8')
        data = '{}'.format(phrase)
        element_page = list(string.ascii_letters + string.digits)
        random.shuffle(element_page)
        token = ''.join(element_page[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
