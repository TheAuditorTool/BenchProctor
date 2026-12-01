# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("format_header", __name__)


@bp.route("/format_header", methods=["POST"])
def format_header():
    summary = request.headers.get('Origin', '')
    form = FormData(payload=summary)
    remittance = form.payload
    os.unlink('/var/app/data/' + str(remittance))
    return jsonify({"result": "success"})
