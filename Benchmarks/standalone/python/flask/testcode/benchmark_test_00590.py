# SPDX-License-Identifier: Apache-2.0
import csv
import jsonschema
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def archive_guests():
    subject = (request.form.getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    snapshot_stack = {'value': subject}
    data = snapshot_stack.get('value', '')
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/guests/archive", view_func=archive_guests, methods=["POST"])
