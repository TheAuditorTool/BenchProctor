# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rate_benefits", __name__)


@bp.post("/rate", endpoint="benefits_rate")
def rate_benefits():
    summary = request.headers.get('Accept', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
