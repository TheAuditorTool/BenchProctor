# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import jsonschema


bp = Blueprint("rank_clinics", __name__)


@bp.post("/clinics/rank")
def rank_clinics():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    quote = str(graphql_var).split(',')
    data = ' '.join(quote)
    item_line = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not item_line:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, row = str(data).rpartition('.')
    piece_part = base64.urlsafe_b64encode(hmac.new(item_line.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(row.encode(), piece_part):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
