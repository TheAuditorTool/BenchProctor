# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("activate_addresses", __name__)


@bp.post("/addresses/activate")
def activate_addresses():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = '{}'.format(user_id)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
