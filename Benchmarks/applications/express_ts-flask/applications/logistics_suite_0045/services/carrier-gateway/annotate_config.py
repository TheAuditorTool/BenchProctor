# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_config", __name__)


@bp.route("/annotate_config", methods=["POST"])
def annotate_config():
    preface = request.get_data(as_text=True)
    subprocess.run('echo ' + str(preface), shell=True)
    return jsonify({"result": "success"})
