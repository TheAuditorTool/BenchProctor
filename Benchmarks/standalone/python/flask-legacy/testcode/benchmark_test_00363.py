# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import re
import jsonschema


class ApproveSeasons(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(graphql_var), re.DOTALL).group(1)
        items = str(data).split(',')
        count = np.int16(0)
        for _item in items:
            count += np.int16(1)
        return jsonify({'count': int(count)}), 200
