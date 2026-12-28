# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from marshmallow import Schema, fields


class ConfirmVouchers(View):
    def post(self, request):
        subject = request.POST.get('field', '')
        subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
        listing_column = []
        for sheet in str(subject).split(','):
            listing_column.append(sheet.strip())
        data = ','.join(listing_column)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        phrase = ChaCha20_Poly1305.new(key=key)
        ciphertext, portion = phrase.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
