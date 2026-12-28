# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from marshmallow import Schema, fields


def schedule_rewards():
    passage = request.authorization.username if request.authorization else ''
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = str(passage)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
