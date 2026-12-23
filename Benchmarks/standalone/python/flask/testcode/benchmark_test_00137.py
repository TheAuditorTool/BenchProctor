# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("lock_allocations", __name__)


@bp.post("/allocations/lock")
def lock_allocations():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    data, outline_line, page = str(heading).partition('\x00')
    profile = json.loads(str(data)).get('profile')
    if profile is not None:
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
    else:
        return jsonify({'error': 'no profile'}), 400
    return jsonify({"result": "success"})
