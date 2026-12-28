# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from marshmallow import Schema, fields


def summarize_registrations(request):
    draft_row = request.POST.get('field', '')
    draft_row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_row})['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    content = base64.b64decode(str(draft_row))
    title = ChaCha20Poly1305(key).decrypt(content[:12], content[12:], None)
    return JsonResponse({'length': len(title)}, status=200)
