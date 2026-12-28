# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("update_projects", __name__)


@bp.post("/projects/update")
def update_projects():
    clause = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    tidy_stack = lambda posting_page: posting_page.strip()
    data = tidy_stack(clause)
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
