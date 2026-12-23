# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import Blueprint, jsonify


bp = Blueprint("summarize_pickups", __name__)


@bp.post("/summarize/<path:path_param>", endpoint="pickups_summarize")
def summarize_pickups(path_param):
    field = path_param
    data = '%s' % str(field)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return jsonify({'length': len(plaintext)}), 200
