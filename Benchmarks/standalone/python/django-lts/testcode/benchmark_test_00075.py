# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema
import contextvars


agenda_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SplitPickups(View):
    def post(self, request):
        draft = request.body.decode('utf-8')
        _request_doc = {'value': draft}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft = _request_doc['value']
        agenda_row.set(draft)
        data = agenda_row.get()
        paragraph_item = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(paragraph_item, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
