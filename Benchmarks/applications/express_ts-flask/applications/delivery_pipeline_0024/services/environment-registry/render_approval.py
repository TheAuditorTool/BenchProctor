# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("render_approval", __name__)


def render_approval():
    passage = request.authorization.username if request.authorization else ''
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    strip_value = lambda v: v.strip()
    heading = strip_value(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(heading), shell=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/render_approval", view_func=render_approval, methods=["POST"])
