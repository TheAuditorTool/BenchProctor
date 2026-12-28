# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
from pydantic import create_model


def resolve_panel(phrase):
    def prepare_row():
        return phrase.strip()
    return prepare_row

def duplicate_dispatches():
    segment_leaf = request.cookies.get('session_token', '')
    segment_leaf = create_model('_RequestModel', value=(str | None, None))(value=segment_leaf).value
    summary = resolve_panel(segment_leaf)
    data = summary()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/dispatches/duplicate", view_func=duplicate_dispatches, methods=["POST"])
