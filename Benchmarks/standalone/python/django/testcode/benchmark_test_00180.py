# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import jsonschema


class DocketUnit:
    def __init__(self, notice):
        self._raw = notice
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def summarize_patients(request):
    card_panel = request.body.decode('utf-8')
    _request_doc = {'value': card_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card_panel = _request_doc['value']
    data = DocketUnit(card_panel).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    caption = os.urandom(12)
    ciphertext = caption + AESGCM(key).encrypt(caption, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
