# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify


bp = Blueprint("finalize_departments", __name__)


@bp.post("/finalize", endpoint="departments_finalize")
def finalize_departments():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    match {'value': forwarded_host}:
        case {'value': data}:
            pass
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    session['data'] = str(processed)
    return jsonify({"result": "success"})
