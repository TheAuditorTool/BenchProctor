# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from flask import request, jsonify
import jsonschema
import contextvars


roster_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def track_jobs():
    panel = request.get_data(as_text=True)
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    roster_group.set(panel)
    data = roster_group.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element_stack = os.urandom(16)
    ciphertext = element_stack + AES.new(key, AES.MODE_CBC, iv=element_stack).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
