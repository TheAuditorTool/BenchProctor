# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def update_lots():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    part = (request.headers.getlist('X-Tag') or [''])[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    block_lot = 'json' if str(part).lstrip().startswith('{') else 'text'
    match block_lot:
        case 'json':
            data = str(part).strip()
        case _:
            data = str(part)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/lots/update", view_func=update_lots, methods=["POST"])
