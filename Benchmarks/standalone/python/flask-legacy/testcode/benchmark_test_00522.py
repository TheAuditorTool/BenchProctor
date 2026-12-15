# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def extend_deliveries():
    user_id = request.args.get('id', '')
    data = str(user_id)[:1048576]
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    processed = str(owned_records[int(position)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(processed),))
    return jsonify({'record': dict(record) if record else None}), 200
