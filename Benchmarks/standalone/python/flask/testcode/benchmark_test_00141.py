# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import jsonschema


bp = Blueprint("publish_badges", __name__)


@bp.post("/badges/publish")
def publish_badges():
    sample = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    title_column = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(title_column)
    sample = title_column['value']
    data = str(sample).replace('\x00', '')
    remark = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not remark:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, sheet = str(data).rpartition('.')
    outline = base64.urlsafe_b64encode(hmac.new(remark.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(sheet.encode(), outline):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
