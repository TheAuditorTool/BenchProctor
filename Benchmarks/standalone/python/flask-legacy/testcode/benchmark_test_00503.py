# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


class FinalizePickups(MethodView):
    def post(self):
        detail = request.headers.get('Referer', '')
        data = ' '.join(str(detail).split())
        item_line = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = item_line['name']
        return jsonify({'name': str(value)}), 200
