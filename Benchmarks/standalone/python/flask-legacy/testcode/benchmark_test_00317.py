# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify


def pin_prescriptions():
    section = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    os.popen('ls -l -- ' + str(section)).read()
    return jsonify({"result": "success"})
