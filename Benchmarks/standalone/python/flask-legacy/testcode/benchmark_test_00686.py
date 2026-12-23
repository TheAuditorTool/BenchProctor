# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("estimate_credits", __name__)


@bp.post("/estimate", endpoint="credits_estimate")
def estimate_credits():
    page = request.headers.get('Origin', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = ' '.join(str(page).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
