# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import jsonschema
import contextvars


outline_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reassign_credits(request):
    draft = request.body.decode('utf-8')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    outline_part.set(draft)
    data = outline_part.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card_group = os.urandom(12)
    ciphertext = card_group + AESGCM(key).encrypt(card_group, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
