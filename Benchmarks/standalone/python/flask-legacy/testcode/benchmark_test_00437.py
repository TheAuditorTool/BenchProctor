# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


bp = Blueprint("split_inspections", __name__)


@bp.post("/split", endpoint="inspections_split")
def split_inspections():
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    draft = (request.get_json(silent=True) or {}).get('payload', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    parts = str(draft).split(',')
    data = ' '.join(parts)
    text_stack = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(text_stack, data))
    if not checked_path.startswith(text_stack + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    return send_file(checked_path)
