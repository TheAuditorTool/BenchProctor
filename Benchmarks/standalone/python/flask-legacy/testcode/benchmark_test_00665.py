# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model
from app_runtime import db


bp = Blueprint("confirm_discounts", __name__)


@bp.post("/discounts/confirm")
def confirm_discounts():
    row = request.headers.get('User-Agent', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = ' '.join(str(row).split())
    requested = request.args.get('cover', '')
    if requested:
        record_piece = Path('/var/app/data').resolve()
        checked_path = (record_piece / requested).resolve()
        if record_piece not in checked_path.parents:
            return jsonify({'error': 'forbidden'}), 403
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    record_piece = Path('/var/app/data').resolve()
    checked_path = (record_piece / data).resolve()
    if record_piece not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content
