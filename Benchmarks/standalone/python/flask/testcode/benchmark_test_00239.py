# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify


def hold_allocations():
    sample = request.headers.get('Referer', '')
    data = str(sample).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
