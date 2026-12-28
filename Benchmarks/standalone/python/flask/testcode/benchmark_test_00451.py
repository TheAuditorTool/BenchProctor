# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


class CancelLessons(MethodView):
    def post(self):
        requested = request.args.get('folder', '')
        if requested:
            chunk = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if chunk is None or chunk['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            session['folder'] = requested
        quote_part = request.get_data(as_text=True)
        record_id = int(str(quote_part))
        chunk = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
        if chunk is None or chunk['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
