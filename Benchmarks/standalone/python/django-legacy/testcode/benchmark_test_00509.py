# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
import json
import jsonschema


def lock_rentals(request):
    chunk = request.POST.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    try:
        data = json.loads(chunk).get('value', chunk)
    except (json.JSONDecodeError, AttributeError):
        data = chunk
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    section_item = os.urandom(8)
    ciphertext = section_item + DES3.new(key[:24], DES3.MODE_CBC, iv=section_item).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
