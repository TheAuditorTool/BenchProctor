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


class CreateCampaigns(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            title = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + title + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
        summary_tile = request.META.get('HTTP_HOST', '')
        data = [sample for sample in [summary_tile, None] if sample is not None][0]
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            heading_piece = serialization.load_pem_public_key(fh.read())
        remark_field = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        heading_piece.verify(remark_field, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
            return JsonResponse({'error': 'invalid token'}, status=401)
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
