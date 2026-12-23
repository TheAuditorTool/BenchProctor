# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("unlock_terms", __name__)


@bp.post("/unlock", endpoint="terms_unlock")
def unlock_terms():
    portion = request.get_data(as_text=True)
    data = '{}'.format(portion)
    requested = request.args.get('offset', '0')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success", "offset": requested})
