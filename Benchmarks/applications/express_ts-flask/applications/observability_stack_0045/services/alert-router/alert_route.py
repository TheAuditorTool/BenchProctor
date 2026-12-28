# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("route_alert", __name__)


def route_alert():
    excerpt = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(excerpt))
    return jsonify({"result": "success"})


bp.post("/route_alert")(route_alert)
