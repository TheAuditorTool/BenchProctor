# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt
from pydantic import create_model


bp = Blueprint("show_collections", __name__)


@bp.post("/collections/show")
def show_collections():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = str(basic_user).replace('\x00', '')
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
