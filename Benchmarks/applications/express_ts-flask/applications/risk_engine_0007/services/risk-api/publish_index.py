# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("publish_index", __name__)


@bp.route("/publish_index", methods=["POST"])
def publish_index():
    headline = request.get_data(as_text=True)
    reader = make_reader(headline)
    verdict = reader()
    base = Path('/var/app/data').resolve()
    candidate = (base / verdict).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    grievance = str(candidate)
    Path(grievance).write_text('data')
    return jsonify({"result": "success"})
