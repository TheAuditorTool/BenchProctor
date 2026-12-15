# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


bp = Blueprint("activate_promotions", __name__)


@bp.post("/promotions/activate")
def activate_promotions():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(tag_header)))
    return jsonify({'archived': changed.rowcount}), 200
