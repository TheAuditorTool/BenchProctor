# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class ReviewGrants(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        form = FormData(payload=raw_body)
        data = form.payload
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
