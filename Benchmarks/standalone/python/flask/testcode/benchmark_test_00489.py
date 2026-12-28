# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("estimate_vendors", __name__)


@bp.post("/estimate", endpoint="vendors_estimate")
def estimate_vendors():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    posting = {'value': graphql_var}
    data = posting.get('value', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
