# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("update_prices", __name__)


@bp.post("/prices/update")
def update_prices():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    fields = {'value': header_value}
    data = fields.get('value', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = str(candidate)
    os.unlink(checked_path)
    return jsonify({"result": "success"})
