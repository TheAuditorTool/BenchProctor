# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_record", __name__)


@bp.route("/merge_record", methods=["POST"])
def merge_record():
    memo = request.get_data(as_text=True)
    cohort, _sep, _rest = str(memo).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / cohort).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    gauge = str(candidate)
    Path(gauge).write_text('data')
    return jsonify({"result": "success"})
