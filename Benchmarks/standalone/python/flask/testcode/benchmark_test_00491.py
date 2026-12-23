# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("update_grants", __name__)


@bp.post("/update", endpoint="grants_update")
def update_grants():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['channel'] = requested
    summary = request.headers.get('X-Forwarded-Host', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    data, quote_entry, sentence = str(summary).partition('\x00')
    return send_file('/var/app/data/' + str(data))
