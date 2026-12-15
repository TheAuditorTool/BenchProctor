# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("archive_charge", __name__)


def archive_charge():
    caption = request.headers.get('User-Agent', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    remittance = caption if caption else 'default'
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_charge", view_func=archive_charge, methods=["POST"])
