# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("pause_promotions", __name__)


@bp.post("/promotions/pause")
def pause_promotions():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    if tag_value:
        data = tag_value
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
