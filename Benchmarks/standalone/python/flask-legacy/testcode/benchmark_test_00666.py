# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def pin_tasks():
    multipart_value = request.form.get('multipart_field', '')
    data, _sep, _rest = str(multipart_value).partition('\x00')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})
