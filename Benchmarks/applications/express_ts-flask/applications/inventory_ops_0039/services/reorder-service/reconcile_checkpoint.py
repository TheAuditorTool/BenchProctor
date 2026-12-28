# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reconcile_checkpoint", __name__)


def reconcile_checkpoint():
    snippet = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    backorder = ' '.join(str(snippet).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(backorder))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/reconcile_checkpoint")(reconcile_checkpoint)
