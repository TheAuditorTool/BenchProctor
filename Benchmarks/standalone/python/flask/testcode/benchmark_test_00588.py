# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class ApproveGuests(MethodView):
    def post(self):
        chunk = request.get_data(as_text=True)
        panel_block = []
        for portion in str(chunk).split(','):
            panel_block.append(portion.strip())
        data = ','.join(panel_block)
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
