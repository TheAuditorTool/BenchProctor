# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
from pydantic import create_model


def assign_addresses():
    record = (request.get_json(silent=True) or {}).get('payload', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = record if record else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
