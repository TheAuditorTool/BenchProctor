# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
from pydantic import create_model


def list_carriers():
    paragraph = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = str(paragraph).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/carriers/list", view_func=list_carriers, methods=["POST"])
