# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import io
import jsonschema


def settle_invoices(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return JsonResponse({'length': len(plaintext)}, status=200)
