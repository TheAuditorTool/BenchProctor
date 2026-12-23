# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("format_summary", __name__)


@bp.route("/format_summary", methods=["POST"])
def format_summary():
    note = request.headers.get('User-Agent', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary = ','.join(map(str.strip, str(note).split(',')))
    os.unlink('/var/app/data/' + str(summary))
    return jsonify({"result": "success"})
