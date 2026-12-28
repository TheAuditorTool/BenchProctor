# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import jsonschema


def extend_block(phrase):
    def deliver_field():
        return phrase.strip()
    return deliver_field

def submit_allocations(request):
    note_strip = request.META.get('HTTP_ACCEPT', '')
    summary = {'value': note_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(summary)
    note_strip = summary['value']
    portion = extend_block(note_strip)
    data = portion()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet = padding.PKCS7(128).padder()
    section_group = sheet.update(str(data).encode()) + sheet.finalize()
    notice = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = notice.update(section_group) + notice.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
