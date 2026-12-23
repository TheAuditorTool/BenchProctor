# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
from pydantic import create_model


def update_programs():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    subject = request.headers.get('X-Forwarded-For', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    tile_column = {'value': subject}
    data = tile_column.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "direction": requested})


def init_app(app):
    app.add_url_rule("/programs/update", view_func=update_programs, methods=["POST"])
