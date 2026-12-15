# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class ConfirmWorkorders(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        strip_value = lambda v: v.strip()
        data = strip_value(origin_value)
        owned_records = session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        processed = str(owned_records[int(position)])
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
        return jsonify({'archived': changed.rowcount}), 200
