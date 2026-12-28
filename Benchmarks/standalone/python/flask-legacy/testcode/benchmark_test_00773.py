# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reopen_venues", __name__)


@bp.post("/reopen", endpoint="venues_reopen")
def reopen_venues():
    field = request.get_data(as_text=True)
    parts = []
    for token in str(field).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})
