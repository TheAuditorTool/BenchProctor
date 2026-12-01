# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_snapshot", __name__)


@bp.route("/resolve_snapshot", methods=["POST"])
def resolve_snapshot():
    note = request.args.get('id', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(note)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    persona = handshake
    os.system('echo ' + str(persona))
    return jsonify({"result": "success"})
