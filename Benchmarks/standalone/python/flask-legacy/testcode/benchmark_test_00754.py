# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("transfer_articles", __name__)


@bp.post("/transfer", endpoint="articles_transfer")
def transfer_articles():
    requested = request.args.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('task=' + str(requested),))
    draft = request.headers.get('X-Custom-Header', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data, panel_lot, title = str(draft).partition('\x00')
    subprocess.check_output(['ls', '-l', '--', data])
    return jsonify({"result": "success"})
