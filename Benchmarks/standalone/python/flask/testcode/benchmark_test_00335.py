# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def pin_pledges():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    def gather_batch(extent):
        return extent.strip()
    data = gather_batch(raw_body)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sentence_record = os.urandom(12)
    ciphertext = sentence_record + AESGCM(key).encrypt(sentence_record, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/pledges/pin", view_func=pin_pledges, methods=["POST"])
