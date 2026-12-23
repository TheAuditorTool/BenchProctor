# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model


def approve_products():
    field = request.files['upload'].filename
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '%s' % str(field)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
