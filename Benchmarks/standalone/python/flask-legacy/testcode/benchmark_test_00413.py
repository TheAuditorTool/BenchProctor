# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
import yaml
from flask import request, jsonify
import jsonschema


class RestoreDepartments(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        data = json.loads(json_value).get('value', '')
        documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
