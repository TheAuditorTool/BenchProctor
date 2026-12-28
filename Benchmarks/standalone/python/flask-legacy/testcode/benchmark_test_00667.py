# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def restore_shipments():
    title = request.form.get('field', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = ','.join(map(str.strip, str(title).split(',')))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/shipments/restore", view_func=restore_shipments, methods=["POST"])
