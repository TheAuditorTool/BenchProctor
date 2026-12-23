# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model


def split_timesheets():
    sheet = request.authorization.username if request.authorization else ''
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = str(sheet).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
