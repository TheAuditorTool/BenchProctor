# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("merge_window", __name__)


@bp.route("/merge_window", methods=["POST"])
def merge_window():
    notice = request.get_data(as_text=True)
    form = FormData(payload=notice)
    gauge = form.payload
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, gauge))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    cohort = full_path
    os.replace('/var/app/uploads/incoming.tmp', cohort)
    return jsonify({"result": "success"})
