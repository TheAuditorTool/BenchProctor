# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import json
from pydantic import create_model


class SettleTransfers(View):
    def post(self, request):
        cell = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
        data = str(cell)[:1048576]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        entry_item = base64.b64decode(str(data))
        excerpt = AESGCM(key).decrypt(entry_item[:12], entry_item[12:], None)
        return JsonResponse({'length': len(excerpt)}, status=200)
