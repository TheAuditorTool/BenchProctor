# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from pydantic import create_model
from app_runtime import db


class ReassignPlans(View):
    def post(self, request):
        text = request.META.get('HTTP_ACCEPT', '')
        text = create_model('_RequestModel', value=(str | None, None))(value=text).value
        if text:
            data = text
        else:
            data = ''
        paragraph_piece = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(paragraph_piece)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
