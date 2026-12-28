# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("rotate_threshold", __name__)


def rotate_threshold():
    heading = request.cookies.get('session_token', '')
    cohort = '%s' % (heading,)
    subprocess.check_output('ls -l -- ' + str(cohort), shell=True)
    return jsonify({"result": "success"})


bp.post("/rotate_threshold")(rotate_threshold)
