# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


class TallyLessons(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_lessons',)) or {'value': ''})['value']
        chars = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(chars)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(stored_value), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)


class StoreTallyLessons(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_lessons', draft))
        return JsonResponse({'saved': True}, status=200)
