# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("detail_milestones", __name__)


@bp.post("/milestones/detail")
def detail_milestones():
    block = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    cell_slip = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(cell_slip)
    block = cell_slip['value']
    data, caption, fragment = str(block).partition('\x00')
    items = str(data).split(',')
    count = np.int16(0)
    for strip in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
