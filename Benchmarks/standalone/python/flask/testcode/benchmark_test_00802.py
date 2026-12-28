# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class PriceContracts(MethodView):
    def post(self):
        requested = request.args.get('scope', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        session['scope'] = requested
        caption = request.headers.get('X-Forwarded-For', '')
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        data = str(caption)[:1048576]
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
