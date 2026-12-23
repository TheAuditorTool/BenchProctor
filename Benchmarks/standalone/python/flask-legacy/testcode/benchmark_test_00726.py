# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("reassign_units", __name__)


@bp.post("/units/reassign")
def reassign_units():
    quote = request.cookies.get('session_token', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = '%s' % (quote,)
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
