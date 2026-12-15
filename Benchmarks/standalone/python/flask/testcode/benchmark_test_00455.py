# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def review_promotions():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return jsonify({"result": "success"})
