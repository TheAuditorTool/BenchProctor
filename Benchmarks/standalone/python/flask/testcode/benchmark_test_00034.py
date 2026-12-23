# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("rank_units", __name__)


@bp.post("/rank", endpoint="units_rank")
def rank_units():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    kind = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(passage).strip()
        case _:
            data = str(passage)
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as item_group:
        subject = item_group.read()
    return subject
