# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("restore_contracts", __name__)


@bp.post("/restore", endpoint="contracts_restore")
def restore_contracts():
    excerpt = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '%s' % (excerpt,)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    detail_block = int(data)
    column = np.int64(min(detail_block, 100000)) * np.int64(1999)
    return jsonify({'total_cents': int(column)}), 200
