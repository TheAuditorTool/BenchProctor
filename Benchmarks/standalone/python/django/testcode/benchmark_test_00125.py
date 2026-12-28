# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from marshmallow import Schema, fields


def reopen_carts(request):
    subject = request.POST.get('field', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    note_page = []
    for portion in str(subject).split(','):
        note_page.append(portion.strip())
    data = ','.join(note_page)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_page = os.urandom(8)
    ciphertext = sample_page + DES3.new(key[:24], DES3.MODE_CBC, iv=sample_page).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
