# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_snapshot", __name__)


def merge_snapshot():
    remark = request.get_data(as_text=True)
    try:
        rendition = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        rendition = remark
    documents = [json.loads(line) for line in str(rendition).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.post("/merge_snapshot")(merge_snapshot)
