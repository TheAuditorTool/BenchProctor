# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("audit_window", __name__)


@bp.route("/audit_window", methods=["POST"])
def audit_window():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': passage}
    handshake = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
