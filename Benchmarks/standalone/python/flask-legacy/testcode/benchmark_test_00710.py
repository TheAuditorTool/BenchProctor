# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import json
import jsonschema


class RestoreTerms(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        try:
            data = json.loads(field_value).get('value', field_value)
        except (json.JSONDecodeError, AttributeError):
            data = field_value
        quantity = int(str(data))
        total_cents = np.int32(quantity) * np.int32(1999)
        return jsonify({'total_cents': int(total_cents)}), 200
