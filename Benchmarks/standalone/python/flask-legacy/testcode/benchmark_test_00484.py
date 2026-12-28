# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("show_refunds", __name__)


@bp.post("/show", endpoint="refunds_show")
def show_refunds():
    title = request.get_data(as_text=True)
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    if title:
        data = title
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
