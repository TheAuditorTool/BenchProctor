# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("batch_carriers", __name__)


@bp.post("/carriers/batch")
def batch_carriers():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    code = compile(str(nested_value), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "archived": requested})
