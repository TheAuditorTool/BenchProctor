# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
import numpy as np
from flask import request, jsonify
import jsonschema


class ConfirmDispatches(MethodView):
    def post(self):
        strip = request.headers.get('Origin', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        data = ' '.join(str(strip).split())
        arr = np.array(json.loads(str(data)))
        return jsonify({'items': int(arr.size)}), 200
