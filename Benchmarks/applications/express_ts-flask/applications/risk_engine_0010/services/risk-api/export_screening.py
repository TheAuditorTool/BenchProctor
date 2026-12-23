# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("export_screening", __name__)


@bp.post("/export_screening")
def export_screening():
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    entries = {'value': passage}
    verdict = entries.get('value', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(verdict))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
