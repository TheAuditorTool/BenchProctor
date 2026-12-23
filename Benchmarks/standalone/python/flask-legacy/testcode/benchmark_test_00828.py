# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import io
from app_runtime import db


class SchedulePositions(MethodView):
    def post(self):
        summary = request.headers.get('User-Agent', '')
        field_batch = io.StringIO()
        field_batch.write(str(summary))
        data = field_batch.getvalue()
        requested = request.args.get('parent', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            session['parent'] = requested
        block = session.get('owned_records') or []
        notice = str(data).strip()
        if not notice.isdigit() or int(notice) >= len(block):
            return jsonify({'error': 'forbidden'}), 403
        data = str(block[int(notice)])
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
