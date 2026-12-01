# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
import os
import re


bp = Blueprint("build_manifest", __name__)


@bp.route("/build_manifest", methods=["POST"])
def build_manifest():
    heading = os.environ.get('DOCUMENTS_INPUT_0058', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    dossier = heading
    subprocess.Popen('echo ' + str(dossier), shell=True).wait()
    return jsonify({"result": "success"})
