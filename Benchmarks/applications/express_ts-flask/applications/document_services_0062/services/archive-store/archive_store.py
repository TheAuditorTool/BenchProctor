# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("store_archive", __name__)


@bp.post("/store_archive")
def store_archive():
    passage = (request.get_json(silent=True) or {}).get("documents_payload", "")
    documents = [json.loads(line) for line in str(passage).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
