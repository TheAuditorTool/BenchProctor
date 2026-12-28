# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def pin_partners():
    chunk_batch = request.authorization.username if request.authorization else ''
    match {'value': chunk_batch}:
        case {'value': data}:
            pass
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200


def init_app(app):
    app.add_url_rule("/partners/pin", view_func=pin_partners, methods=["POST"])
