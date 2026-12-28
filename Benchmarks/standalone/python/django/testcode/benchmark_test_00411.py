# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
from marshmallow import Schema, fields


class UnlockShifts(View):
    def post(self, request):
        notice = request.POST.get('field', '')
        notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
        data = str(notice)[:1048576]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        subject_unit = padding.PKCS7(128).padder()
        subject = subject_unit.update(str(data).encode()) + subject_unit.finalize()
        sheet = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = sheet.update(subject) + sheet.finalize()
        return JsonResponse({'length': len(ciphertext)}, status=200)
