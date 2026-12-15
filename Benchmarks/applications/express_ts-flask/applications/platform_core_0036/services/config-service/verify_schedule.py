# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("verify_schedule", __name__)


@bp.post("/verify_schedule")
def verify_schedule():
    blurb = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(blurb)
    return send_file('/var/app/data/' + str(handshake))
