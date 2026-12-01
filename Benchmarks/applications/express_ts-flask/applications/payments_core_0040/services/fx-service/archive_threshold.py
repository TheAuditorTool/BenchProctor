# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, jsonify
import os


bp = Blueprint("archive_threshold", __name__)


@bp.route("/archive_threshold", methods=["POST"])
def archive_threshold():
    note = os.environ.get('PAYMENTS_INPUT_0040', '')
    strip_value = lambda v: v.strip()
    ledger = strip_value(note)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", ledger):
        return jsonify({'error': 'forbidden'}), 400
    disbursement = ledger
    subprocess.Popen('echo ' + str(disbursement), shell=True).wait()
    return jsonify({"result": "success"})
