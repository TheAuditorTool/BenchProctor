# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields
import contextvars


roster_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ApproveVendors(View):
    def post(self, request):
        requested = request.GET.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            request.session['consent'] = requested
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
        roster_unit.set(nested_value)
        data = roster_unit.get()
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            draft = serialization.load_pem_public_key(fh.read())
        topic_line = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        draft.verify(topic_line, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
            return JsonResponse({'error': 'invalid token'}, status=401)
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
