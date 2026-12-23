# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import functools
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


def list_contacts():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    panel = functools.partial(''.join, [str(forwarded_ip)])
    data = panel()
    memo_item = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(memo_item, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
