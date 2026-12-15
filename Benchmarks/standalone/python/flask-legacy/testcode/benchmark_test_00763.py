# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("finalize_facilities", __name__)


@bp.post("/facilities/finalize")
def finalize_facilities():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    data = '{}'.format(forwarded_host)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return jsonify({"result": "success"})
