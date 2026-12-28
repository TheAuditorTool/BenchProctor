# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


class BulletinExtent:
    def __init__(self, column):
        self._raw = column
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("list_customers", __name__)


@bp.post("/customers/list")
def list_customers():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = BulletinExtent(graphql_var).value
    items = str(data).split(',')
    count = np.int16(0)
    for section_card in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
