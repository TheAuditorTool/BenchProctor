# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("pause_fleets", __name__)


@bp.post("/pause", endpoint="fleets_pause")
def pause_fleets():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = '%s' % str(tag_header)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return jsonify({'name': str(value)}), 200
    else:
        return jsonify({'error': 'not found'}), 404
    return jsonify({"result": "success"})
