# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import jsonschema
from flask import request, jsonify
from app_runtime import db


class FinalizeCarts(MethodView):
    def post(self):
        requested = request.args.get('offset', '0')
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
        title = request.form.get('multipart_field', '')
        _request_doc = {'value': title}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        title = _request_doc['value']
        snapshot_row = 'json' if str(title).lstrip().startswith('{') else 'text'
        match snapshot_row:
            case 'json':
                data = str(title).strip()
            case _:
                data = str(title)
        memo_item = str(data)
        if memo_item[:1] in ('=', '+', '-', '@', '\t', '\r'):
            memo_item = "'" + memo_item
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([memo_item, 'active'])
        return jsonify({"result": "success"})
