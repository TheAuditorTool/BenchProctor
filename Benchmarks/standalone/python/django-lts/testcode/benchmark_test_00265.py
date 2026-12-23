# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import re
import jwt
from marshmallow import Schema, fields


def rank_suppliers(request):
    requested = request.GET.get('consent', '')
    if requested:
        slot = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + slot + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    page_entry = request.META.get('HTTP_X_FORWARDED_HOST', '')
    page_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page_entry})['value']
    data = re.fullmatch(r'(.*)', str(page_entry), re.DOTALL).group(1)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        element = serialization.load_pem_public_key(fh.read())
    quote = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    element.verify(quote, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JsonResponse({'error': 'invalid token'}, status=401)
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
