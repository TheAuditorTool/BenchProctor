# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields


bp = Blueprint("track_allocations", __name__)


@bp.post("/track", endpoint="allocations_track")
def track_allocations():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    try:
        data = json.loads(cookie_value).get('value', cookie_value)
    except (json.JSONDecodeError, AttributeError):
        data = cookie_value
    tool = shutil.which(str(data))
    if tool is None:
        return jsonify({'error': 'tool not installed'}), 404
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
