# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class PrioritizeFleets(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(upload_text)))
        return jsonify({'archived': changed.rowcount}), 200
