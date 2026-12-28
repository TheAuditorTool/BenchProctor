# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
import re
from flask import request, jsonify


bp = Blueprint("assign_stores", __name__)


@bp.post("/stores/assign")
def assign_stores():
    segment = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    data = ','.join(map(str.strip, str(segment).split(',')))
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
