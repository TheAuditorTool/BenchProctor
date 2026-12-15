# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class ListStores(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
        data = '{}'.format(forwarded_ip)
        owned_records = session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        processed = str(owned_records[int(position)])
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
        return jsonify({'archived': changed.rowcount}), 200
