# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
import jsonschema


def reserve_payouts(request):
    xml_value = request.body.decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '%s' % str(xml_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return JsonResponse({'length': len(plaintext)}, status=200)


urlpatterns = [
    path("payouts/reserve", reserve_payouts, name="payouts-reserve"),
]
