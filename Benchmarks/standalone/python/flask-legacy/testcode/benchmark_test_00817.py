# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db, db_conn


class BatchLocations(MethodView):
    def post(self, path_param):
        quote = path_param
        quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
        if quote:
            data = quote
        else:
            data = ''
        requested = request.args.get('offset', '0')
        try:
            requested = int(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
        db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
        return jsonify({"result": "success"})
