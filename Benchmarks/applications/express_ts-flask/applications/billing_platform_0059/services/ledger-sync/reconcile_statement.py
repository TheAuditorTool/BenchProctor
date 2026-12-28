# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_statement", __name__)


@bp.route("/reconcile_statement", methods=["POST"])
def reconcile_statement():
    wording = request.headers.get('Accept', '')
    def normalize(value):
        return value.strip()
    remittance = normalize(wording)
    base = Path('/var/app/data').resolve()
    dunning = (base / remittance).resolve()
    if base not in dunning.parents:
        return jsonify({'error': 'forbidden'}), 403
    Path(dunning).write_text('data')
    return jsonify({"result": "success"})
