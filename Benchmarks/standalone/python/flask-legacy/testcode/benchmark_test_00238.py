# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_inspections", __name__)


@bp.post("/inspections/create")
def create_inspections():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = ' '.join(str(ua_value).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return jsonify({'length': len(plaintext)}), 200
