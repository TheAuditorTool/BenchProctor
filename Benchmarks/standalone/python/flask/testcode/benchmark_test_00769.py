# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import json
from app_runtime import db


class ClosePurchases(MethodView):
    def post(self):
        text = request.files['upload'].read().decode('utf-8', 'ignore')
        try:
            data = json.loads(text).get('value', text)
        except (json.JSONDecodeError, AttributeError):
            data = text
        excerpt_sheet = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
        if excerpt_sheet is None or excerpt_sheet['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
