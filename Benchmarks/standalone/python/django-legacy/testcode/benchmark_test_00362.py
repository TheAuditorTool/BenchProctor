# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class SummarizeVouchers(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
        data = '{}'.format(header_value)
        requested = request.GET.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            sentence_sheet = serialization.load_pem_public_key(fh.read())
        tile_lot = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        sentence_sheet.verify(tile_lot, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
