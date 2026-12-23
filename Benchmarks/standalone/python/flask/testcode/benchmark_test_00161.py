# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import json
from pydantic import create_model


def create_jobs():
    field = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    try:
        data = json.loads(field).get('value', field)
    except (json.JSONDecodeError, AttributeError):
        data = field
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
