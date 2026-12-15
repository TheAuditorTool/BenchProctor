# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("close_memberships", __name__)


@bp.post("/close", endpoint="memberships_close")
def close_memberships():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = str(forwarded_ip).replace('\x00', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
