# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
import jsonschema


def suspend_vouchers(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = str(note)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot_extent = os.urandom(8)
    ciphertext = snapshot_extent + DES3.new(key[:24], DES3.MODE_CBC, iv=snapshot_extent).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
