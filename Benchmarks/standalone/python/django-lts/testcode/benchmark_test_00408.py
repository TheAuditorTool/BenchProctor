# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


def reconcile_patients(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = '%s' % str(forwarded_ip)
    _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("patients/reconcile", reconcile_patients, name="patients-reconcile"),
]
