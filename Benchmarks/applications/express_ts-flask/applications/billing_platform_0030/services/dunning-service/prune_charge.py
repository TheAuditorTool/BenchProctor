# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from pathlib import Path
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("prune_charge", __name__)


@bp.route("/prune_charge", methods=["POST"])
def prune_charge():
    snippet = request.form.get('field', '')
    form = FormData(payload=snippet)
    arrears = form.payload
    base = Path('/var/app/data').resolve()
    candidate = (base / arrears).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    remittance = str(candidate)
    os.unlink(remittance)
    return jsonify({"result": "success"})
