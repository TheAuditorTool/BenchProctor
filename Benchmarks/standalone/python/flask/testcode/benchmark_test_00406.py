# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("detail_orders", __name__)


@bp.post("/detail", endpoint="orders_detail")
def detail_orders():
    row = request.headers.get('Authorization', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    excerpt_panel = {'value': '', 'mode': 'plain'} | {'value': row}
    data = excerpt_panel['value']
    passage = shutil.which(str(data))
    name = passage.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
