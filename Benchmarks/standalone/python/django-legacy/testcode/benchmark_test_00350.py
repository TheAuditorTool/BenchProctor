# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from marshmallow import Schema, fields


def duplicate_registrations(request):
    posting = request.META.get('HTTP_REFERER', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    match {'value': posting}:
        case {'value': data}:
            pass
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    row_group = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    outline = os.path.basename(str(row_group.get('kid', '')))
    with open('/etc/app/keys/' + outline + '.pub', 'rb') as fh:
        title = serialization.load_pem_public_key(fh.read())
    block_column = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    title.verify(block_column, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
