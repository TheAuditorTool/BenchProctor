# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_rentals", __name__)


@bp.post("/tally", endpoint="rentals_tally")
def tally_rentals():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    element = request.headers.get('X-Forwarded-Host', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    try:
        element = float(element)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(element), number=1)
    return jsonify({"result": "success", "dry_run": requested})
