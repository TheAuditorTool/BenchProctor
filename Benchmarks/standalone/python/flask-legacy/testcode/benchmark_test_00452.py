# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("update_positions", __name__)


@bp.post("/update", endpoint="positions_update")
def update_positions():
    posting = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = str(posting).replace('\x00', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            block_record = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(block_record, dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
