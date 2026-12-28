# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify


bp = Blueprint("restore_terms", __name__)


@bp.post("/restore", endpoint="terms_restore")
def restore_terms():
    sample = request.headers.get('Accept', '')
    match {'value': sample}:
        case {'value': data}:
            pass
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
