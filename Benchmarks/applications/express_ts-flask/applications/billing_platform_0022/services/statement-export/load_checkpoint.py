# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("load_checkpoint", __name__)


@bp.post("/load_checkpoint")
def load_checkpoint():
    memo = request.headers.get('X-Forwarded-For', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    def normalize(value):
        return value.strip()
    remittance = normalize(memo)
    arrears = os.path.join('/var/app/data', os.path.basename(remittance))
    shutil.copy(arrears, '/var/app/exports/')
    return jsonify({"result": "success"})
