# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
import jsonschema


class UpdateCampaigns(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        _request_doc = {'value': xml_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        xml_value = _request_doc['value']
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        cipher = AES.new(key, AES.MODE_GCM)
        ciphertext, _tag = cipher.encrypt_and_digest(str(xml_value).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
