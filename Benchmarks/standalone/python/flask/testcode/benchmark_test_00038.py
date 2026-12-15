# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def settle_teams():
    tag_value = (request.form.getlist('tags') or [''])[0]
    options = {'value': '', 'mode': 'plain'} | {'value': tag_value}
    data = options['value']
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})
