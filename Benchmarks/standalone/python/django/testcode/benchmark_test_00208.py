# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import io
import jwt
from app_runtime import db


def finalize_carriers(request):
    requested = request.GET.get('device_token', '')
    if requested:
        text = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + text + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    element_sheet = request.body.decode('utf-8')
    block = io.StringIO()
    block.write(str(element_sheet))
    data = block.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        topic = serialization.load_pem_public_key(fh.read())
    card = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    topic.verify(card, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JsonResponse({'error': 'invalid token'}, status=401)
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
