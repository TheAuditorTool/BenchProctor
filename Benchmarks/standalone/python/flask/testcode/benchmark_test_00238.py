# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("list_transfers", __name__)


@bp.post("/transfers/list")
def list_transfers():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = [item for item in [upload_name, None] if item is not None][0]
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return redirect(str(processed))
