# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_credits", __name__)


@bp.post("/list", endpoint="credits_list")
def list_credits():
    quote = request.headers.get('X-Custom-Header', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    def values(item):
        yield item
    data = next(values(quote))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(data))
    return jsonify({"result": "success"})
