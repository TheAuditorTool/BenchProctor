# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("review_payments", __name__)


@bp.post("/payments/review")
def review_payments():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    match {'value': xml_value}:
        case {'value': data}:
            pass
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
