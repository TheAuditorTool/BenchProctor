# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import io
import jsonschema


def finalize_fulfillments(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(header_value))
    data = buffer.getvalue()
    _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("fulfillments/finalize", finalize_fulfillments, name="fulfillments-finalize"),
]
