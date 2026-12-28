# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


class DetailCredits(View):
    def post(self, request):
        posting = request.META.get('HTTP_HOST', '')
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        data = str(posting)[:1048576]
        token = '%06d' % random.SystemRandom().randrange(1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
