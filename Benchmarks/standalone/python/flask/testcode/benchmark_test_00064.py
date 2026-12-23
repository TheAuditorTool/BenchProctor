# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("close_promotions", __name__)


@bp.post("/close", endpoint="promotions_close")
def close_promotions():
    sentence = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    kind = 'json' if str(sentence).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(sentence).strip()
        case _:
            data = str(sentence)
    checked_path = os.path.normpath(data)
    return send_file('/var/app/data/' + str(checked_path))
