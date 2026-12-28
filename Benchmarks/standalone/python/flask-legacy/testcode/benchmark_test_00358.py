# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


class NotifyReviews(MethodView):
    def post(self):
        title = request.headers.get('Authorization', '')
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        convert_row = lambda snapshot_panel: snapshot_panel.strip()
        data = convert_row(title)
        requested = request.args.get('signature', '')
        if requested:
            if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
                requested = "'" + requested
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
