# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import jsonschema
from flask import request, jsonify
from app_runtime import db


class BatchReviews(MethodView):
    def post(self):
        requested = request.args.get('offset', '0')
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
        summary = request.form.get('multipart_field', '')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        subject_block = 'json' if str(summary).lstrip().startswith('{') else 'text'
        match subject_block:
            case 'json':
                data = str(summary).strip()
            case _:
                data = str(summary)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return jsonify({"result": "success"})
