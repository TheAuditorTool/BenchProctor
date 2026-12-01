# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("grant_share", __name__)


@bp.route("/grant_share", methods=["POST"])
def grant_share():
    citation = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(citation)):
        return jsonify({'error': 'forbidden'}), 400
    snippet = citation
    subprocess.run('echo ' + str(snippet), shell=True)
    return jsonify({"result": "success"})
