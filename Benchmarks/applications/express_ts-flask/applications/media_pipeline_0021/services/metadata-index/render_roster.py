# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("render_roster", __name__)


@bp.route("/render_roster", methods=["POST"])
def render_roster():
    citation = request.headers.get('Authorization', '')
    montage = ' '.join(str(citation).split())
    subprocess.run(['echo', montage], shell=False)
    return jsonify({"result": "success"})
