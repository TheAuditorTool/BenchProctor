# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def review_trips():
    sentence = request.headers.get('X-Custom-Header', '')
    requested = request.args.get('audience', 'team')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(sentence),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200
