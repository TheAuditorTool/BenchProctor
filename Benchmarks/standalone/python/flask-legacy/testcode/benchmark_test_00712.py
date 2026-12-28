# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db_conn


class TrackDeliveries(MethodView):
    def post(self):
        requested = request.args.get('order_by', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
        summary = request.headers.get('X-Forwarded-Host', '')
        summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
        data = str(summary).replace('\x00', '')
        db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
        return jsonify({"result": "success", "order_by": requested})
