# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import io
from app_runtime import db


class ArchiveVisits(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        buffer = io.StringIO()
        buffer.write(str(user_id))
        data = buffer.getvalue()
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
