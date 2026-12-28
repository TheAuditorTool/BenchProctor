# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("apply_macro", __name__)


@bp.route("/apply_macro", methods=["POST"])
def apply_macro():
    synopsis = (request.get_json(silent=True) or {}).get("support_payload", "")
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    base = Path('/var/app/data').resolve()
    inquiry = (base / synopsis).resolve()
    if base not in inquiry.parents:
        return jsonify({'error': 'forbidden'}), 403
    return send_file(inquiry)
