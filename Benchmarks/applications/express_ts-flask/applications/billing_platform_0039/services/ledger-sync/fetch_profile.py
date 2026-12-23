# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("fetch_profile", __name__)


@bp.route("/fetch_profile", methods=["POST"])
def fetch_profile():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    def normalize(value):
        return value.strip()
    arrears = normalize(paragraph)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(arrears))
    return jsonify({"result": "success"})
