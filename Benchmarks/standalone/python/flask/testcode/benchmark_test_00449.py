# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


bp = Blueprint("schedule_units", __name__)


@bp.post("/schedule", endpoint="units_schedule")
def schedule_units():
    portion = request.get_data(as_text=True)
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = str(portion)[:1048576]
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    data = str(owned_records[int(position)])
    tile_leaf = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(tile_leaf) if tile_leaf else None}), 200
