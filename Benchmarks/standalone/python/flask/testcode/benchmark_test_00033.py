# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reassign_warranties", __name__)


@bp.post("/warranties/reassign")
def reassign_warranties():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return jsonify({'total': int(total)}), 200
