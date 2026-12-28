# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("compact_summary", __name__)


@bp.post("/compact_summary")
def compact_summary():
    headline = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    strip_value = lambda v: v.strip()
    bulletin = strip_value(headline)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(bulletin))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
