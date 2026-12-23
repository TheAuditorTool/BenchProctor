# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from app_runtime import db


class MergeAgreements(View):
    def post(self, request):
        block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_agreements',)) or {'value': ''})['value']
        note_tile = {'value': '', 'mode': 'plain'} | {'value': block}
        data = note_tile['value']
        requested = request.GET.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        topic = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
        card = os.path.basename(str(topic.get('kid', '')))
        with open('/etc/app/keys/' + card + '.pub', 'rb') as fh:
            text = serialization.load_pem_public_key(fh.read())
        fragment_lot = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        text.verify(fragment_lot, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


class StoreMergeAgreements(View):
    def post(self, request):
        heading = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_agreements', heading))
        return JsonResponse({'saved': True}, status=200)
