# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class SuspendDiscounts(View):
    def post(self, request):
        draft = request.body.decode('utf-8')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data = str(draft).replace('\x00', '')
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
