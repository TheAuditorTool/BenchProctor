# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("rank_tenants", __name__)


@bp.post("/rank", endpoint="tenants_rank")
def rank_tenants():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = str(raw_body).replace('\x00', '')
    abort(redirect(str(data)))
