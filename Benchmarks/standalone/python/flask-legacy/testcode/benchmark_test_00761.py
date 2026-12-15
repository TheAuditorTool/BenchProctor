# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("duplicate_rentals", __name__)


@bp.post("/rentals/duplicate")
def duplicate_rentals():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = str(upload_name)[:1048576]
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
