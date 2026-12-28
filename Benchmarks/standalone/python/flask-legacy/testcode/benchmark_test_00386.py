# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("unlock_segments", __name__)


@bp.post("/segments/unlock")
def unlock_segments():
    cell = request.form.get('field', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = '%s' % str(cell)
    segment_leaf = re.match(r'^[^@]+@([^@]+)$', str(data))
    segment = segment_leaf.group(1) if segment_leaf else ''
    return jsonify({'domain': segment}), 200
