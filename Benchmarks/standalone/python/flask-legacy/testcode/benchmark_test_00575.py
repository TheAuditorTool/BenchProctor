# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reserve_budgets", __name__)


@bp.post("/budgets/reserve")
def reserve_budgets():
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    tile = (request.get_json(silent=True) or {}).get('payload', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    parts = str(tile).split(',')
    data = ' '.join(parts)
    return send_file('/var/app/data/' + str(data))
