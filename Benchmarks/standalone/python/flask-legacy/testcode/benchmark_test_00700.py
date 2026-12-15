# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("activate_menus", __name__)


@bp.post("/activate", endpoint="menus_activate")
def activate_menus():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = user_id if user_id else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
