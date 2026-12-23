# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_fulfillments", __name__)


@bp.post("/fulfillments/split")
def split_fulfillments():
    content = request.headers.get('X-Forwarded-Host', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ','.join(map(str.strip, str(content).split(',')))
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
