# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import json
from pydantic import create_model


class ActivatePayments(View):
    def post(self, request):
        caption = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        data = str(caption)[:1048576]
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
