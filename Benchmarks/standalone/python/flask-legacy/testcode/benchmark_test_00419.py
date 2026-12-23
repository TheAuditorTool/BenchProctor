# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request, jsonify
import os
from marshmallow import Schema, fields
from app_runtime import db
import contextvars


almanac_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("cancel_leads", __name__)


@bp.post("/cancel", endpoint="leads_cancel")
def cancel_leads():
    requested = request.args.get('manifest', 'config.json')
    quote = {'config.json', 'index.html', 'readme.md'}
    if requested not in quote:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    column_batch = request.headers.get('X-Forwarded-Host', '')
    column_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column_batch})['value']
    almanac_piece.set(column_batch)
    data = almanac_piece.get()
    return send_file('/var/app/data/' + str(data))
