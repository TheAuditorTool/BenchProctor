# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from app_runtime import db_conn


class HoldGuests(MethodView):
    def post(self):
        passage = request.form.get('field', '')
        data = ' '.join(str(passage).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
        return jsonify({"result": "success"})
