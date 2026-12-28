# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from marshmallow import Schema, fields


def lock_estimates(request):
    requested = request.GET.get('device_token', '')
    if requested:
        detail = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + detail + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    sample_column = request.body.decode('utf-8')
    sample_column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample_column})['value']
    data = '%s' % (sample_column,)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    memo = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    detail = os.path.basename(str(memo.get('kid', '')))
    with open('/etc/app/keys/' + detail + '.pub', 'rb') as fh:
        panel = serialization.load_pem_public_key(fh.read())
    note_column = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    panel.verify(note_column, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
