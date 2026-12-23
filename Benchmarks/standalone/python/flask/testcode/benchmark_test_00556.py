# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reopen_credits", __name__)


@bp.post("/reopen", endpoint="credits_reopen")
def reopen_credits():
    topic = request.get_data(as_text=True)
    data = '{}'.format(topic)
    requested = request.args.get('offset', '0')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success", "offset": requested})
