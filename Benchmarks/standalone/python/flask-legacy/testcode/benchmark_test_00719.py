# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("reopen_devices", __name__)


@bp.post("/devices/reopen")
def reopen_devices():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    buffer = io.StringIO()
    buffer.write(str(basic_user))
    data = buffer.getvalue()
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
