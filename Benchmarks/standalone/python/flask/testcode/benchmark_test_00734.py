# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify


def summarize_stores():
    multipart_value = request.form.get('multipart_field', '')
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
