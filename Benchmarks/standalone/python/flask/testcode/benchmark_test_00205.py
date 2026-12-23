# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def review_workorders():
    posting = request.form.get('field', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = '{}'.format(posting)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cell_sheet = os.urandom(12)
    ciphertext = cell_sheet + AESGCM(key).encrypt(cell_sheet, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/workorders/review", view_func=review_workorders, methods=["POST"])
