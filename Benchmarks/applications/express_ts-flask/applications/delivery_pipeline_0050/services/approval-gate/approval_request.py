# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("request_approval", __name__)


def request_approval():
    memo = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(memo), 'r') as fh:
        content = fh.read()
    return content


bp.post("/request_approval")(request_approval)
