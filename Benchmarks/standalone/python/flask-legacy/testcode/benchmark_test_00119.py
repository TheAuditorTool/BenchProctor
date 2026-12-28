# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
import jsonschema
from app_runtime import db


class ShowPeriods(MethodView):
    def post(self):
        requested = request.args.get('expand', 'true')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = str(raw_body)[:1048576]
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
