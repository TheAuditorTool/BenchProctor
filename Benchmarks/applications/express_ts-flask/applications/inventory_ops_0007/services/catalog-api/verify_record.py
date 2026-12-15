# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("verify_record", __name__)


@bp.post("/verify_record")
def verify_record():
    notice = request.get_data(as_text=True)
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': notice}
    backorder = options['value']
    restock = os.path.join('/var/app/data', os.path.basename(backorder))
    with open(restock, 'r') as fh:
        content = fh.read()
    return content
