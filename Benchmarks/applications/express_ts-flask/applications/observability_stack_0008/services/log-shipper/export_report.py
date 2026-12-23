# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_report", __name__)


def export_report():
    preface = request.headers.get('X-Forwarded-Host', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    gauge = str(preface).replace('\x00', '')
    os.unlink('/var/app/data/' + str(gauge))
    return jsonify({"result": "success"})


bp.post("/export_report")(export_report)
