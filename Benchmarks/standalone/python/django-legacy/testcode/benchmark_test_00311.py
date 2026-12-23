# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
import json
import jsonschema


def duplicate_appointments(request):
    record = request.POST.get('multipart_field', '')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    try:
        data = json.loads(record).get('value', record)
    except (json.JSONDecodeError, AttributeError):
        data = record
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    block_page = AES.new(key, AES.MODE_GCM)
    ciphertext, summary = block_page.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
