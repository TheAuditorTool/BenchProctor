# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify


def reassign_leases():
    multipart_value = request.form.get('multipart_field', '')
    data = '%s' % (multipart_value,)
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success", "dry_run": requested})
