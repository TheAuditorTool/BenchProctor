# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class ShowTransfers(MethodView):
    def post(self):
        heading = request.headers.get('User-Agent', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        data = '{}'.format(heading)
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        with _engine.connect() as conn:
            conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
        return jsonify({"result": "success"})
