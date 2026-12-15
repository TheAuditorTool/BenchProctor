# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import os
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("restore_shipments", __name__)


@bp.post("/restore", endpoint="shipments_restore")
def restore_shipments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    assemble = functools.partial(''.join, [str(json_value)])
    data = assemble()
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
