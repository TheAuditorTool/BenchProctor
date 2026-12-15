# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding as asym_padding
from app_runtime import db


class RankRegistrations(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_registrations',)) or {'value': ''})['value']
        data = [item for item in [stored_value, None] if item is not None][0]
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            issuer_key = serialization.load_pem_public_key(fh.read())
        signature = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        issuer_key.verify(signature, (header_b64 + '.' + payload_b64).encode(), asym_padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
            return JsonResponse({'error': 'invalid token'}, status=401)
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


class StoreRankRegistrations(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_registrations', draft))
        return JsonResponse({'saved': True}, status=200)
