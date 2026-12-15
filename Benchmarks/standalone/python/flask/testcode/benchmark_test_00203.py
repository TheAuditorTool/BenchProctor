# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("review_rentals", __name__)


@bp.post("/rentals/review")
def review_rentals():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    data = str(upload_text).replace('\x00', '')
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    processed = str(owned_records[int(position)])
    ids = [item.strip() for item in str(processed).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
