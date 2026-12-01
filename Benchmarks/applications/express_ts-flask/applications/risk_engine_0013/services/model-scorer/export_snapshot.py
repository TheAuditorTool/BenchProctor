# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("export_snapshot", __name__)


@bp.route("/export_snapshot", methods=["POST"])
def export_snapshot():
    headline = request.get_data(as_text=True)
    def normalize(value):
        return value.strip()
    verdict = normalize(headline)
    base = Path('/var/app/data').resolve()
    candidate = (base / verdict).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    grievance = str(candidate)
    os.unlink(grievance)
    return jsonify({"result": "success"})
