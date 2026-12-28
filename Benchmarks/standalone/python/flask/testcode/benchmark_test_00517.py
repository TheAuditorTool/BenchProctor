# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class FinalizeEvents(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = ' '.join(str(upload_name).split())
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = result['name']
        return jsonify({'name': str(value)}), 200
