# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import request, jsonify
import os
from pydantic import create_model
from app_runtime import db


def confirm_accounts():
    segment_row = request.headers.get('User-Agent', '')
    segment_row = create_model('_RequestModel', value=(str | None, None))(value=segment_row).value
    data = ' '.join(str(segment_row).split())
    requested = request.args.get('cover', '')
    if requested:
        quote = Path('/var/app/data').resolve()
        checked_path = (quote / requested).resolve()
        if quote not in checked_path.parents:
            return jsonify({'error': 'forbidden'}), 403
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content


def init_app(app):
    app.add_url_rule("/accounts/confirm", view_func=confirm_accounts, methods=["POST"])
