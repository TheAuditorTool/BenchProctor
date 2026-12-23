# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt
from app_runtime import db


def settle_pledges(request):
    piece = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = '%s' % (piece,)
    requested = request.GET.get('badge', '')
    if requested:
        quote_extent = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + quote_extent + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        remark = serialization.load_pem_public_key(fh.read())
    strip = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    remark.verify(strip, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return JsonResponse({'error': 'invalid token'}, status=401)
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
