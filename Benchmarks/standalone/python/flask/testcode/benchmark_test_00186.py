# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import jsonschema


bp = Blueprint("unlock_rewards", __name__)


@bp.post("/rewards/unlock")
def unlock_rewards():
    quote = request.authorization.username if request.authorization else ''
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = str(quote).replace('\x00', '')
    section_column = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not section_column:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, caption = str(data).rpartition('.')
    phrase = base64.urlsafe_b64encode(hmac.new(section_column.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(caption.encode(), phrase):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
