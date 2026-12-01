# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import subprocess


bp = Blueprint("merge_manifest", __name__)


@bp.route("/merge_manifest/<path_param>", methods=["POST"])
def merge_manifest(path_param):
    summary = path_param
    subprocess.run(['echo', summary], shell=False)
    return jsonify({"result": "success"})
