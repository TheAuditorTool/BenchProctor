# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt
from pydantic import create_model


bp = Blueprint("lock_dispatches", __name__)


@bp.post("/dispatches/lock")
def lock_dispatches():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    if graphql_var:
        data = graphql_var
    else:
        data = ''
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
