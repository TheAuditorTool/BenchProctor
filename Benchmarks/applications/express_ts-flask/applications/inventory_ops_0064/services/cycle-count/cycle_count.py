# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("run_cycle_count", __name__)


@bp.route("/run_cycle_count", methods=["POST"])
def run_cycle_count():
    heading = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    base = Path('/var/app/data').resolve()
    backorder = (base / heading).resolve()
    if base not in backorder.parents:
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(backorder)
    return Response(stream, mimetype='application/octet-stream')
