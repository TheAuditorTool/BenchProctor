# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import jsonschema


class ReviewBranches(MethodView):
    def post(self):
        sheet = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': sheet}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sheet = _request_doc['value']
        try:
            data = json.loads(sheet).get('value', sheet)
        except (json.JSONDecodeError, AttributeError):
            data = sheet
        profile = json.loads(str(data)).get('profile')
        if profile is None:
            return jsonify({'error': 'no profile'}), 400
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
