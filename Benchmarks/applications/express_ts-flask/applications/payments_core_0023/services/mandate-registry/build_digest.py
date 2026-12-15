# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, jsonify
import os
from pathlib import Path


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("build_digest", __name__)


@bp.post("/build_digest")
def build_digest():
    headline = os.environ.get('PAYMENTS_INPUT_0023', '')
    form = FormData(payload=headline)
    disbursement = form.payload
    Path('/var/app/data/' + str(disbursement)).write_text('data')
    return jsonify({"result": "success"})
