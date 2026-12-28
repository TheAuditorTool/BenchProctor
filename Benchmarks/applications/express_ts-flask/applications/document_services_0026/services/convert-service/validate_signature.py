# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("validate_signature", __name__)


def validate_signature():
    preface = request.authorization.username if request.authorization else ''
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", preface):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(preface), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/validate_signature")(validate_signature)
