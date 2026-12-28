# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("schedule_estimates", __name__)


@bp.post("/estimates/schedule")
def schedule_estimates():
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['zoom'] = requested
    heading = request.get_data(as_text=True)
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '{}'.format(heading)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
