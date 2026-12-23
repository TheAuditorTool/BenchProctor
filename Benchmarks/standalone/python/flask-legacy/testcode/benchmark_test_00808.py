# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import jsonschema


class LeafletRow:
    def __init__(self, block):
        self._raw = block
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class DuplicateListings(MethodView):
    def post(self):
        part_lot = request.form.get('field', '')
        _request_doc = {'value': part_lot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part_lot = _request_doc['value']
        data = LeafletRow(part_lot).value
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
