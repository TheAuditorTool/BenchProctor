# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db_conn


class DuplicateDrivers(MethodView):
    def post(self):
        requested = request.args.get('article', '3')
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
        session['article'] = requested
        heading = request.headers.get('X-Forwarded-Host', '')
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        data = heading if heading else 'default'
        db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
        return jsonify({"result": "success"})
