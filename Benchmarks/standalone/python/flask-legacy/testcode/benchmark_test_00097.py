# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class AssignCampaigns(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        data = '%s' % str(ua_value)
        try:
            data = int(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        with _engine.connect() as conn:
            conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(data))
        return jsonify({"result": "success"})
