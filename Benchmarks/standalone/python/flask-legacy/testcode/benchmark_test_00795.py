# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("activate_receipts", __name__)


@bp.post("/activate", endpoint="receipts_activate")
def activate_receipts():
    snapshot = request.cookies.get('session_token', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ' '.join(str(snapshot).split())
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['data'] = str(data)
    return jsonify({"result": "success"})
