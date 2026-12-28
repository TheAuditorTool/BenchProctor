# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import io
from marshmallow import Schema, fields


bp = Blueprint("transfer_fleets", __name__)


@bp.post("/transfer", endpoint="fleets_transfer")
def transfer_fleets():
    listing = request.headers.get('Authorization', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    buffer = io.StringIO()
    buffer.write(str(listing))
    data = buffer.getvalue()
    return '', 302, {'Location': str(data)}
