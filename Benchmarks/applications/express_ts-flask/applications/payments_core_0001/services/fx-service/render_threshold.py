# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("render_threshold", __name__)


@bp.route("/render_threshold", methods=["POST"])
def render_threshold():
    phrase = request.headers.get('X-Custom-Header', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    remittance = ' '.join(str(phrase).split())
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(remittance))
    return jsonify({"result": "success"})
