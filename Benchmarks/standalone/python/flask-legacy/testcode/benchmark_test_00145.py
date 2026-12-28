# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import re
from marshmallow import Schema, fields
from app_runtime import db


def tally_returns():
    sentence = request.form.get('field', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = re.fullmatch(r'(.*)', str(sentence), re.DOTALL).group(1)
    requested = request.args.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200


def init_app(app):
    app.add_url_rule("/returns/tally", view_func=tally_returns, methods=["POST"])
