# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from marshmallow import Schema, fields


def estimate_packages(request):
    excerpt = request.META.get('HTTP_USER_AGENT', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = ' '.join(str(excerpt).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_group = base64.b64decode(str(data))
    record = ChaCha20Poly1305(key).decrypt(sample_group[:12], sample_group[12:], None)
    return JsonResponse({'length': len(record)}, status=200)
