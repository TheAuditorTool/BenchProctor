# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


def activate_tenants():
    title = (request.get_json(silent=True) or {}).get('payload', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = str(title)[:1048576]
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('page=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tenants/activate", view_func=activate_tenants, methods=["POST"])
