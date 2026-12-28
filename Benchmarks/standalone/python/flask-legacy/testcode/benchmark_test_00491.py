# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("track_workorders", __name__)


@bp.post("/track", endpoint="workorders_track")
def track_workorders():
    section = request.files['upload'].filename
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
