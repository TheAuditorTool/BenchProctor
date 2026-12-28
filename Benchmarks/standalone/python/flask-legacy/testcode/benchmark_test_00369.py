# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
import jsonschema


def extend_vendors():
    outline = request.form.get('multipart_field', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    memo_batch = {'value': outline}
    data = memo_batch.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item = os.urandom(8)
    ciphertext = item + DES3.new(key[:24], DES3.MODE_CBC, iv=item).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
