# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_receipt", __name__)


def export_receipt():
    remark = request.headers.get('User-Agent', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    def normalize(value):
        return value.strip()
    rendition = normalize(remark)
    os.popen('ls -l -- ' + str(rendition)).read()
    return jsonify({"result": "success"})


bp.post("/export_receipt")(export_receipt)
