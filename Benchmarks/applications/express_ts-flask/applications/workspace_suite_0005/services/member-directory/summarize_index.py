# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("summarize_index", __name__)


@bp.route("/summarize_index", methods=["POST"])
def summarize_index():
    citation = (request.get_json(silent=True) or {}).get('payload', '')
    form = FormData(payload=citation)
    snippet = form.payload
    os.unlink('/var/app/data/' + str(snippet))
    return jsonify({"result": "success"})
