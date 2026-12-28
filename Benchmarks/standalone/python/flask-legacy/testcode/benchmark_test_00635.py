# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import jsonschema


class MergeEstimates(MethodView):
    def post(self):
        portion = request.form.get('multipart_field', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        segment_leaf = {'value': '', 'mode': 'plain'} | {'value': portion}
        data = segment_leaf['value']
        snapshot_sheet = json.loads(data)
        return jsonify({'parsed': str(snapshot_sheet)}), 200
