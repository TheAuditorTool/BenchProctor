# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
import io
from marshmallow import Schema, fields


def hold_bookings(request):
    tile = request.POST.get('field', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    notice_sheet = io.StringIO()
    notice_sheet.write(str(tile))
    data = notice_sheet.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element = os.urandom(12)
    ciphertext = element + ChaCha20Poly1305(key).encrypt(element, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
