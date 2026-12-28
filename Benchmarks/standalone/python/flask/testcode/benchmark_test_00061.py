# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db


class RestorePayouts(MethodView):
    def post(self):
        piece = request.headers.get('Origin', '')
        _request_doc = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        piece = _request_doc['value']
        data = f'{piece!s}'
        requested = request.args.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        data = str(data == 'true')
        eval(str(data))
        return jsonify({"result": "success"})
