# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reassign_allocations", __name__)


@bp.post("/allocations/reassign")
def reassign_allocations():
    summary = request.authorization.username if request.authorization else ''
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = str(summary).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
