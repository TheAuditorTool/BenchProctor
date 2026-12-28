# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("prioritize_carts", __name__)


@bp.post("/carts/prioritize")
def prioritize_carts():
    clause = request.headers.get('X-Forwarded-For', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    if clause:
        data = clause
    else:
        data = ''
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as fh:
        content = fh.read()
    return content
