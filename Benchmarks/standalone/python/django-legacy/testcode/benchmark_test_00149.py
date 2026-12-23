# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from app_runtime import db


class CloseSubscriptions(View):
    def post(self, request):
        piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_subscriptions',)) or {'value': ''})['value']
        caption_stack = str(piece).split(',')
        data = ' '.join(caption_stack)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            strip = serialization.load_pem_public_key(fh.read())
        remark = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        strip.verify(remark, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


class StoreCloseSubscriptions(View):
    def post(self, request):
        excerpt = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_subscriptions', excerpt))
        return JsonResponse({'saved': True}, status=200)
