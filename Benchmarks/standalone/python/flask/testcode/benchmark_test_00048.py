# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class CasebookUnit:
    payload: str
    content_type: str = 'text/plain'

class ActivateBudgets(MethodView):
    def post(self):
        draft = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        block_field = {'value': draft}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(block_field)
        draft = block_field['value']
        heading = CasebookUnit(payload=draft)
        data = heading.payload
        arr = np.array(json.loads(str(data)))
        return jsonify({'items': int(arr.size)}), 200
