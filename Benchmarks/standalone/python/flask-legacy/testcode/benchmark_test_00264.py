# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("estimate_orders", __name__)


@bp.post("/orders/estimate/<path:path_param>")
def estimate_orders(path_param):
    path_value = path_param
    block = str(path_value).split(',')
    data = ' '.join(block)
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
