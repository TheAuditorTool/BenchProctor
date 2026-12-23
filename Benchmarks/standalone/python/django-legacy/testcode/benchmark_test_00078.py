# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields


def summarize_listings(request):
    paragraph = request.META.get('HTTP_REFERER', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    def values(item):
        yield item
    data = next(values(paragraph))
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['badge'] = requested
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    portion_batch = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    remark = os.path.basename(str(portion_batch.get('kid', '')))
    with open('/etc/app/keys/' + remark + '.pub', 'rb') as fh:
        piece = serialization.load_pem_public_key(fh.read())
    sample = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    piece.verify(sample, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
