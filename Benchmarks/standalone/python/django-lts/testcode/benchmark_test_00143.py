# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


def lock_warehouses(request):
    piece = request.META.get('HTTP_USER_AGENT', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    strip_unit = list(str(piece).split(','))
    cell = []
    while strip_unit:
        cell.append(strip_unit.pop(0).strip())
    data = ','.join(cell)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        sentence = serialization.load_pem_public_key(fh.read())
    caption_entry = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    sentence.verify(caption_entry, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
