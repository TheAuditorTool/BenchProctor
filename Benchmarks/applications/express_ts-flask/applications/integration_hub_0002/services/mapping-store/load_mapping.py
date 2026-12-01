# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("load_mapping", __name__)


@bp.route("/load_mapping", methods=["POST"])
def load_mapping():
    phrase = request.form.get('field', '')
    handshake = ' '.join(str(phrase).split())
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success"})
