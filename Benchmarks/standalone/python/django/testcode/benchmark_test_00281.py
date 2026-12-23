# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding


class BatchDrivers(View):
    def post(self, request):
        heading = json.loads(request.body or b'{}').get('payload', '')
        data = str(heading).replace('\x00', '')
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        with open('/etc/app/keys/issuer.pub', 'rb') as fh:
            column_stack = serialization.load_pem_public_key(fh.read())
        segment = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        column_stack.verify(segment, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
