# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
from flask import session
from pydantic import create_model


def reserve_ratings():
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['zoom'] = requested
    sample = request.get_data(as_text=True)
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = '{}'.format(sample)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
