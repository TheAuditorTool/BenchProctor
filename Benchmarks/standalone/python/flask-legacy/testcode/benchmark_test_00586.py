# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("approve_leases", __name__)


@bp.post("/leases/approve")
def approve_leases():
    user_id = request.args.get('id', '')
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    eval(str(data))
    return jsonify({"result": "success"})
