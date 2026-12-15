# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("ship_log", __name__)


@bp.route("/ship_log", methods=["POST"])
def ship_log():
    wording = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(wording)):
        return jsonify({'error': 'forbidden'}), 400
    cohort = wording
    return '<div>' + str(cohort) + '</div>'
