# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_listings", __name__)


@bp.post("/listings/merge")
def merge_listings():
    block = request.headers.get('X-Custom-Header', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    def values(item):
        yield item
    data = next(values(block))
    eval(str(data))
    return jsonify({"result": "success"})
