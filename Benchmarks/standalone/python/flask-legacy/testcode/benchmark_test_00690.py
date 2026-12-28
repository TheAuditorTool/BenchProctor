# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


class NotifyPlans(MethodView):
    def post(self):
        requested = request.args.get('scope', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
        sample = request.headers.get('Authorization', '')
        data = sample if sample else 'default'
        record_id = int(str(data))
        record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
