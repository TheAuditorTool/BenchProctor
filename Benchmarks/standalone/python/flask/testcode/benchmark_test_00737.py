# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pause_departments", __name__)


@bp.post("/pause", endpoint="departments_pause")
def pause_departments():
    extent = (request.get_json(silent=True) or {}).get('payload', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    def recast_batch(item):
        yield item
    data = next(recast_batch(extent))
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return jsonify({'domain': domain}), 200
