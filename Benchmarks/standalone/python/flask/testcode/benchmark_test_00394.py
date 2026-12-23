# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


class TrackPositions(MethodView):
    def post(self):
        requested = request.args.get('parent', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
        snapshot = request.headers.get('Host', '')
        snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
        if snapshot:
            data = snapshot
        else:
            data = ''
        record_id = int(str(data))
        record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
