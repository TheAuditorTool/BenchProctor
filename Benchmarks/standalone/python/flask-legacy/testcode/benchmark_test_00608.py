# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lock_seasons", __name__)


@bp.post("/seasons/lock")
def lock_seasons():
    fragment = request.get_data(as_text=True)
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    if fragment:
        data = fragment
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
