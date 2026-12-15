# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("close_refunds", __name__)


@bp.post("/refunds/close")
def close_refunds():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = ','.join(map(str.strip, str(json_value).split(',')))
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return Response(status=302, headers={'Location': str(processed)})
