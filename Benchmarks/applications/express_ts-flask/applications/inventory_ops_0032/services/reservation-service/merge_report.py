# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_report", __name__)


@bp.route("/merge_report", methods=["POST"])
def merge_report():
    preface = request.form.get('field', '')
    backorder = '%s' % (preface,)
    subprocess.run(['echo', backorder], shell=False)
    return jsonify({"result": "success"})
