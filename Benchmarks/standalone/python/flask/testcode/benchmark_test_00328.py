# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
import jsonschema


def hold_subscriptions():
    block = request.form.get('multipart_field', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    title_card = 'json' if str(block).lstrip().startswith('{') else 'text'
    match title_card:
        case 'json':
            data = str(block).strip()
        case _:
            data = str(block)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    portion = os.urandom(8)
    ciphertext = portion + DES3.new(key[:24], DES3.MODE_CBC, iv=portion).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
