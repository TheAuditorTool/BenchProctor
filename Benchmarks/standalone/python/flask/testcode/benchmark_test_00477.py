# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def pause_departments():
    page = request.files['upload'].filename
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = '%s' % str(page)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
