# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
import jsonschema


def reserve_drivers(request):
    extent = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    arrange_part = lambda chunk_slip: chunk_slip.strip()
    data = arrange_part(extent)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
