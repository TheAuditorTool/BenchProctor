# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
from marshmallow import Schema, fields


def batch_tickets(request):
    draft = request.GET.get('id', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    match {'value': draft}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    draft_tile = padding.PKCS7(128).padder()
    caption_piece = draft_tile.update(str(data).encode()) + draft_tile.finalize()
    fragment_entry = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = fragment_entry.update(caption_piece) + fragment_entry.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("tickets/batch", batch_tickets, name="tickets-batch"),
]
