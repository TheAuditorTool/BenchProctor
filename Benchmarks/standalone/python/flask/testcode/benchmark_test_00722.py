# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def settle_bookings():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", raw_body):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(raw_body), text=True, capture_output=True)
    return jsonify({"result": "success"})
