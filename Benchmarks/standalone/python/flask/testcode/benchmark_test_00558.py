# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db_conn


class TallyAssets(MethodView):
    def post(self):
        requested = request.args.get('article', '3')
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
        session['article'] = requested
        item = request.headers.get('X-Forwarded-Host', '')
        item = create_model('_RequestModel', value=(str | None, None))(value=item).value
        data = item if item else 'default'
        db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
        return jsonify({"result": "success"})
