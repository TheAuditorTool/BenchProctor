# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class SuspendTours(MethodView):
    def post(self):
        subject = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        data = '%s' % (subject,)
        requested = request.args.get('visibility', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        session['visibility'] = requested
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
