# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("approve_segments", __name__)


@bp.post("/approve", endpoint="segments_approve")
def approve_segments():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = ' '.join(str(raw_body).split())
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(status=302, headers={'Location': str(processed)})
