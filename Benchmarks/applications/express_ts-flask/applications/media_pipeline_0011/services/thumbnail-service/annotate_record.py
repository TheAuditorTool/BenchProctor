# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


bp = Blueprint("annotate_record", __name__)


@bp.route("/annotate_record", methods=["POST"])
def annotate_record():
    memo = request.headers.get('X-Custom-Header', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    strip_value = lambda v: v.strip()
    rendition = strip_value(memo)
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    Path(montage).write_text('data')
    return jsonify({"result": "success"})
