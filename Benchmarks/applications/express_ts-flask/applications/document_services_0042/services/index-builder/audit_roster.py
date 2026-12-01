# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("audit_roster", __name__)


@bp.route("/audit_roster", methods=["POST"])
def audit_roster():
    subtitle = request.args.get('id', '')
    strip_value = lambda v: v.strip()
    addendum = strip_value(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", addendum):
        return jsonify({'error': 'forbidden'}), 400
    dossier = addendum
    subprocess.run('echo ' + str(dossier), shell=True)
    return jsonify({"result": "success"})
