# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("render_manifest", __name__)


@bp.route("/render_manifest", methods=["POST"])
def render_manifest():
    summary = request.get_data(as_text=True)
    form = FormData(payload=summary)
    voucher = form.payload
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    Path(backorder).write_text('data')
    return jsonify({"result": "success"})
