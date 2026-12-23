# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
import jsonschema


class FolioStack:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class EstimateCustomers(MethodView):
    def post(self):
        snapshot_column = request.form.get('field', '')
        _request_doc = {'value': snapshot_column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        snapshot_column = _request_doc['value']
        data = FolioStack(snapshot_column).value
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
