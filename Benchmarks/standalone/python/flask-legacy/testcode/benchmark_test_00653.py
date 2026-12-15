# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from flask import session
import json
from app_runtime import db


bp = Blueprint("activate_batches", __name__)


@bp.post("/batches/activate/<path:path_param>")
def activate_batches(path_param):
    path_value = path_param
    try:
        data = json.loads(path_value).get('value', path_value)
    except (json.JSONDecodeError, AttributeError):
        data = path_value
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
