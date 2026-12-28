# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("confirm_portfolios", __name__)


@bp.post("/confirm/<path:path_param>", endpoint="portfolios_confirm")
def confirm_portfolios(path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data = ' '.join(str(note).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})
