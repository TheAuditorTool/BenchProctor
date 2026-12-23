# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class TransferShipments(MethodView):
    def post(self):
        requested = request.args.get('channel', 'stable')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        panel = request.args.get('id', '')
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = panel if panel else 'default'
        with _engine.connect() as conn:
            conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
        return jsonify({"result": "success", "channel": requested})
