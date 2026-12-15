# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("unlock_parcels", __name__)


@bp.post("/parcels/unlock")
def unlock_parcels():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    def normalize(value):
        return value.strip()
    data = normalize(upload_text)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
