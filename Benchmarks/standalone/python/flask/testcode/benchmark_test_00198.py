# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("plan_positions", __name__)


@bp.post("/plan", endpoint="positions_plan")
def plan_positions():
    sentence = request.headers.get('X-Custom-Header', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = bytes.fromhex(sentence).decode('utf-8', 'ignore')
    outline_line = Path('/var/app/data').resolve()
    checked_path = (outline_line / data).resolve()
    if outline_line not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
