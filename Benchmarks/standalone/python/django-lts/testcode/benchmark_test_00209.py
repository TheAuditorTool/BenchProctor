# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
import jsonschema


def transfer_refunds(request):
    posting_field = request.body.decode('utf-8')
    _request_doc = {'value': posting_field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_field = _request_doc['value']
    data = '{}'.format(posting_field)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot_group = os.urandom(8)
    ciphertext = snapshot_group + DES3.new(key[:24], DES3.MODE_CBC, iv=snapshot_group).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
