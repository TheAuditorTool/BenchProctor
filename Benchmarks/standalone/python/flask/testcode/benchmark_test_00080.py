# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("publish_kits", __name__)


@bp.post("/publish", endpoint="kits_publish")
def publish_kits():
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    tile = request.headers.get('X-Forwarded-For', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    field_record = io.StringIO()
    field_record.write(str(tile))
    data = field_record.getvalue()
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
