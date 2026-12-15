# SPDX-License-Identifier: Apache-2.0
import json
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("merge_macro", __name__)


def merge_macro():
    tagline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = json.loads(tagline).get('value', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(inquiry))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/merge_macro", view_func=merge_macro, methods=["POST"])
