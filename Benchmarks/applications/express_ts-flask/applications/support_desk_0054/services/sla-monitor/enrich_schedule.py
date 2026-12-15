# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("enrich_schedule", __name__)


@bp.route("/enrich_schedule", methods=["POST"])
def enrich_schedule():
    footnote = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    inquiry = f'{footnote!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(grievance))
    return jsonify({"result": "success"})
