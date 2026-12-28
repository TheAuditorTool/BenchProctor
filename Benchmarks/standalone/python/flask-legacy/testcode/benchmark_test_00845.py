# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


logging.basicConfig(level=logging.INFO)

class RestoreOrders(MethodView):
    def post(self):
        requested = request.args.get('signature', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
        page = request.form.get('field', '')
        page = create_model('_RequestModel', value=(str | None, None))(value=page).value
        data = page if page else 'default'
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
