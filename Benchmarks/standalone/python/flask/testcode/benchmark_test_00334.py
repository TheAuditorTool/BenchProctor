# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


def batch_payouts():
    requested = request.args.get('duplicate_of', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    tile = request.form.get('multipart_field', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    data = str(tile).replace('\x00', '')
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
