# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("finalize_rentals", __name__)


@bp.post("/finalize", endpoint="rentals_finalize")
def finalize_rentals():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    match {'value': upload_name}:
        case {'value': data}:
            pass
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    abort(redirect(str(processed)))
