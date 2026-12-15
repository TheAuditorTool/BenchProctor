# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


class ReviewDonations(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        match {'value': origin_value}:
            case {'value': data}:
                pass
        token = '%032x' % random.Random().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
