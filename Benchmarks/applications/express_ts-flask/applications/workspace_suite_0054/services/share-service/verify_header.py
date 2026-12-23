# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("verify_header", __name__)


@bp.post("/verify_header")
def verify_header():
    blurb = request.get_data(as_text=True)
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    wording = ','.join(parts)
    return send_file('/var/app/data/' + str(wording))
