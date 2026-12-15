# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("publish_index", __name__)


@bp.route("/publish_index", methods=["POST"])
def publish_index():
    footnote = request.authorization.username if request.authorization else ''
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    arr = np.array(json.loads(str(inquiry)))
    return jsonify({'items': int(arr.size)}), 200
