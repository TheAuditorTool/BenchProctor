# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
import os


bp = Blueprint("normalize_header", __name__)


@bp.route("/normalize_header", methods=["POST"])
def normalize_header():
    tagline = os.environ.get('PAYMENTS_INPUT_0036', '')
    ledger = '%s' % (tagline,)
    if ledger not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    disbursement = ledger
    subprocess.Popen('echo ' + str(disbursement), shell=True).wait()
    return jsonify({"result": "success"})
