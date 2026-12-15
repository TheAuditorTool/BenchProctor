# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_record", __name__)


def export_record():
    phrase = request.headers.get('User-Agent', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    def normalize(value):
        return value.strip()
    consignment = normalize(phrase)
    os.system('echo ' + str(consignment))
    return jsonify({"result": "success"})


bp.post("/export_record")(export_record)
