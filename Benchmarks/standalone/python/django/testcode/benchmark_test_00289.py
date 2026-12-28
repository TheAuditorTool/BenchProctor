# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


def list_programs(request):
    memo = request.FILES['upload'].name
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = memo if memo else 'default'
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        notice_column = serialization.load_pem_public_key(fh.read())
    remark = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    notice_column.verify(remark, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
