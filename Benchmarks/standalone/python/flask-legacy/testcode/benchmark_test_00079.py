# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from pydantic import create_model


def rate_tenants():
    title = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    match {'value': title}:
        case {'value': data}:
            pass
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tenants/rate", view_func=rate_tenants, methods=["POST"])
