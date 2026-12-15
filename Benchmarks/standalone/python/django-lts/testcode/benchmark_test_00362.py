# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
import jsonschema


class EstimatePatients(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        _request_doc = {'value': xml_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        xml_value = _request_doc['value']
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(8)
        ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(xml_value).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
