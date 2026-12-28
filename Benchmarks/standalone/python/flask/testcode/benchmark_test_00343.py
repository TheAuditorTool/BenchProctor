# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
from marshmallow import Schema, fields


def price_registrations():
    entry = request.headers.get('X-Custom-Header', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    match {'value': entry}:
        case {'value': data}:
            pass
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/registrations/price", view_func=price_registrations, methods=["POST"])
