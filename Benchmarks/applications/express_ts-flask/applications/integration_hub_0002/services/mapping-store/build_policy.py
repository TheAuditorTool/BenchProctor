# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("build_policy", __name__)


@bp.route("/build_policy", methods=["POST"])
def build_policy():
    phrase = request.get_data(as_text=True)
    handshake, _sep, _rest = str(phrase).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    blurb = str(candidate)
    os.unlink(blurb)
    return jsonify({"result": "success"})
