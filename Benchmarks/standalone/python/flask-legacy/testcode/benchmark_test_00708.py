# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("price_batches", __name__)


@bp.post("/price", endpoint="batches_price")
def price_batches():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(tag_header)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})
