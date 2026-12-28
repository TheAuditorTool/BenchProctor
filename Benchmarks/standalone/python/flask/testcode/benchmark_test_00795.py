# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import jsonschema


class ReassignPledges(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        data = ','.join(map(str.strip, str(graphql_var).split(',')))
        quantities = [int(q) for q in str(data).split(',')]
        total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
        return jsonify({'total': int(total)}), 200
