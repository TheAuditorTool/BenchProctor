# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import jsonschema


class ArchiveKits(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        parts = str(json_value).split(',')
        data = ' '.join(parts)
        parsed = yaml.safe_load(data)
        return jsonify({'parsed': str(parsed)}), 200
