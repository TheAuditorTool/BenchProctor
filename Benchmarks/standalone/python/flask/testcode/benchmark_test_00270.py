# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("rate_memberships", __name__)


@bp.post("/memberships/rate")
def rate_memberships():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = ' '.join(str(forwarded_ip).split())
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
