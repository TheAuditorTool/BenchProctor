# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_membership", __name__)


@bp.route("/verify_membership", methods=["POST"])
def verify_membership():
    headline = (request.get_json(silent=True) or {}).get('payload', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    heading = headline if headline else 'default'
    os.popen('ls -l -- ' + str(heading)).read()
    return jsonify({"result": "success"})
