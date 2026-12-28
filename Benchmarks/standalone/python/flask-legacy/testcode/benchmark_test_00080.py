# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("approve_stores", __name__)


@bp.post("/stores/approve")
def approve_stores():
    sample = (request.form.getlist('tags') or [''])[0]
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = str(sample).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
