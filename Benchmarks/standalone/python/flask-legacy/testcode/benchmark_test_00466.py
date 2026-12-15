# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("activate_pledges", __name__)


@bp.post("/activate", endpoint="pledges_activate")
def activate_pledges():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = str(host_value)[:1048576]
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
