# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("batch_branches", __name__)


@bp.post("/batch", endpoint="branches_batch")
def batch_branches():
    accept_value = request.headers.get('Accept', '')
    data = str(accept_value)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    exec(str(processed))
    return jsonify({"result": "success"})
