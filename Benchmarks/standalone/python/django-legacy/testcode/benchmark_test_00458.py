# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
import jsonschema


class SplitReceipts(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        data = bytes.fromhex(header_value).decode('utf-8', 'ignore')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
