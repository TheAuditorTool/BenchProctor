# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_bundle", __name__)


@bp.route("/reconcile_bundle", methods=["POST"])
def reconcile_bundle():
    transcript = request.form.get('field', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success"})
