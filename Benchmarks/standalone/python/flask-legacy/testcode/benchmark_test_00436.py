# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_programs", __name__)


@bp.post("/programs/reconcile")
def reconcile_programs():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    data = ' '.join(str(tag_value).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
