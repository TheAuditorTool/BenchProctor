# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("prune_digest", __name__)


@bp.route("/prune_digest", methods=["POST"])
def prune_digest():
    synopsis = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(synopsis)
    citation = reader()
    base = Path('/var/app/data').resolve()
    candidate = (base / citation).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    preface = str(candidate)
    os.unlink(preface)
    return jsonify({"result": "success"})
