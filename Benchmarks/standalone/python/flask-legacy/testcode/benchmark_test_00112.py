# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class SettleCourses(MethodView):
    def post(self):
        detail = request.headers.get('X-Forwarded-Host', '')
        detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
        data = str(detail)[:1048576]
        requested = request.args.get('parent', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            session['parent'] = requested
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
