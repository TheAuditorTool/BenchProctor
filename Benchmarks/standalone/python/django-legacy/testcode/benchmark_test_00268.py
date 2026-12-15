# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from marshmallow import Schema, fields


class ScheduleMenus(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        data = '%s' % str(user_id)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
        return JsonResponse({'length': len(plaintext)}, status=200)
