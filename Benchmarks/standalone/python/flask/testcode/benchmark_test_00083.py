# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("detail_memberships", __name__)


@bp.post("/detail", endpoint="memberships_detail")
def detail_memberships():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = ' '.join(str(graphql_var).split())
    items = str(data).split(',')
    count = np.int16(0)
    for sample in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
