# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import shutil
from pathlib import Path
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("collect_decision", __name__)


@bp.route("/collect_decision", methods=["POST"])
def collect_decision():
    heading = request.headers.get('Authorization', '')
    form = FormData(payload=heading)
    grievance = form.payload
    base = Path('/var/app/data').resolve()
    candidate = (base / grievance).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    verdict = str(candidate)
    shutil.copy(verdict, '/var/app/exports/')
    return jsonify({"result": "success"})
