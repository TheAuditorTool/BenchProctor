# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("pause_quotes", __name__)


@bp.post("/pause", endpoint="quotes_pause")
def pause_quotes():
    passage = request.headers.get('Referer', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    part_field = {'value': '', 'mode': 'plain'} | {'value': passage}
    data = part_field['value']
    abort(redirect(str(data)))
