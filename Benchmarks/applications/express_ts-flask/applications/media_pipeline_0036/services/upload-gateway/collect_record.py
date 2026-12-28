# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("collect_record", __name__)


@bp.post("/collect_record")
def collect_record():
    paragraph = request.get_data(as_text=True)
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    montage = paragraph if paragraph else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(montage), text=True, capture_output=True)
    return jsonify({"result": "success"})
