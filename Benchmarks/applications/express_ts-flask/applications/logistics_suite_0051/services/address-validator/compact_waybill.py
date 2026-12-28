# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import re
import jsonschema


bp = Blueprint("compact_waybill", __name__)


def compact_waybill():
    caption = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    consignment = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    consignment, _, presented = str(consignment).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), consignment.encode(), hashlib.sha256).digest())
    if not consignment or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(consignment))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/compact_waybill")(compact_waybill)
