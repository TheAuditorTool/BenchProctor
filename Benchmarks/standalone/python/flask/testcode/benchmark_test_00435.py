# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import request, jsonify
from marshmallow import Schema, fields


def reschedule_guests():
    fragment = request.authorization.username if request.authorization else ''
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = str(fragment)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return jsonify({'length': len(plaintext)}), 200
