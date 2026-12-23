# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
import json
from pydantic import create_model


class PlanReviews(View):
    def post(self, request):
        element = json.loads(request.body or b'{}').get('payload', '')
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        data = '{}'.format(element)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        notice_page = base64.b64decode(str(data))
        caption = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(notice_page)
        return JsonResponse({'length': len(caption)}, status=200)
