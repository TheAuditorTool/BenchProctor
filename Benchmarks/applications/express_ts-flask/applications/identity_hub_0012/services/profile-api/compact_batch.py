# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("compact_batch", __name__)


def compact_batch():
    passage = request.headers.get('Accept', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_batch", view_func=compact_batch, methods=["POST"])
