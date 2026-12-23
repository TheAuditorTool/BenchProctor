# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


class RescheduleEstimates(View):
    def post(self, request):
        heading = request.META.get('HTTP_USER_AGENT', '')
        def tidy_part(listing_page):
            return listing_page.strip()
        data = tidy_part(heading)
        summary = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(summary)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
