# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import subprocess


def unlock_bids():
    cookie_value = request.cookies.get('session_token', '')
    data = '%s' % str(cookie_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return jsonify({"result": "success"})
