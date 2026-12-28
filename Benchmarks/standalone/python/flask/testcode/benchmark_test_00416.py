# SPDX-License-Identifier: Apache-2.0
import subprocess
import json
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("settle_tenants", __name__)


@bp.post("/tenants/settle")
def settle_tenants():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = json.loads(raw_body).get('value', '')
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output(['ls', '-l', '--', data])
    return jsonify({"result": "success", "direction": requested})
