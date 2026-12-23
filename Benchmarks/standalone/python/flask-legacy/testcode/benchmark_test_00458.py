# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import jsonschema


class PlanUnits(MethodView):
    def post(self):
        text = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        item_field = {'value': text}
        data = item_field.get('value', '')
        yaml.load(data, Loader=yaml.UnsafeLoader)
        return jsonify({"result": "success"})
