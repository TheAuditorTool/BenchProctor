# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_digest", __name__)


@bp.post("/merge_digest")
def merge_digest():
    blurb = request.headers.get('User-Agent', '')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    if blurb:
        wording = blurb
    else:
        wording = ''
    parsed = json.loads(wording)
    return jsonify({'parsed': str(parsed)}), 200
