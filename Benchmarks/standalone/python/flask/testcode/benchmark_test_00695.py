# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


def reshape_part(quote):
    def rework_row():
        return quote.strip()
    return rework_row

bp = Blueprint("publish_positions", __name__)


@bp.post("/positions/publish")
def publish_positions():
    requested = request.args.get('duplicate_of', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    memo_unit = request.headers.get('User-Agent', '')
    portion = reshape_part(memo_unit)
    data = portion()
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    caption = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(caption) if caption else None}), 200
