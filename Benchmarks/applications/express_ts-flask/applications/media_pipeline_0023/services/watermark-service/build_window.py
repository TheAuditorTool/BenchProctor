# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
import os


bp = Blueprint("build_window", __name__)


@bp.route("/build_window", methods=["POST"])
def build_window():
    quotation = os.environ.get('MEDIA_INPUT_0023', '')
    montage = quotation if quotation else 'default'
    subprocess.Popen('echo ' + str(montage), shell=True).wait()
    return jsonify({"result": "success"})
