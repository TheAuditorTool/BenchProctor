# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def resume_pledges(request):
    xml_value = request.body.decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    form = FormData(payload=xml_value)
    data = form.payload
    _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
