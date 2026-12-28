# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import re
import subprocess
from marshmallow import Schema, fields


def rate_tickets():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = json.loads(raw_body).get('value', '')
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success", "direction": requested})
