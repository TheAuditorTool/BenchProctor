# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("reopen_timesheets", __name__)


@bp.post("/reopen", endpoint="timesheets_reopen")
def reopen_timesheets():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    try:
        data = json.loads(forwarded_host).get('value', forwarded_host)
    except (json.JSONDecodeError, AttributeError):
        data = forwarded_host
    arr = np.array(json.loads(str(data)))
    return jsonify({'items': int(arr.size)}), 200
