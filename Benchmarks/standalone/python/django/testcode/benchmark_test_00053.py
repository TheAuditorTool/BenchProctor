# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import io
from marshmallow import Schema, fields


def confirm_deposits(request):
    tile = request.POST.get('field', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    listing_card = io.StringIO()
    listing_card.write(str(tile))
    data = listing_card.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item = padding.PKCS7(128).padder()
    notice = item.update(str(data).encode()) + item.finalize()
    note = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = note.update(notice) + note.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
