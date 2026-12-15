# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("duplicate_shipments", __name__)


@bp.post("/duplicate", endpoint="shipments_duplicate")
def duplicate_shipments():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    data = '%s' % (forwarded_host,)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
