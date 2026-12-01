# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_invoice", __name__)


@bp.route("/compact_invoice", methods=["POST"])
def compact_invoice():
    citation = request.get_data(as_text=True)
    parts = str(citation).split(',')
    remittance = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    arrears = remittance
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return jsonify({"result": "success"})
