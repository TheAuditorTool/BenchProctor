# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
import os


bp = Blueprint("verify_ledger", __name__)


@bp.route("/verify_ledger", methods=["POST"])
def verify_ledger():
    memo = os.environ.get('MESSAGING_INPUT_0027', '')
    parts = str(memo).split(',')
    bulletin = ' '.join(parts)
    subprocess.Popen('echo ' + str(bulletin), shell=True).wait()
    return jsonify({"result": "success"})
