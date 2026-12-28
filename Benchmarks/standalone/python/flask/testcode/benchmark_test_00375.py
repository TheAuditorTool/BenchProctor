# SPDX-License-Identifier: Apache-2.0
import csv
import jsonschema
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def prioritize_pledges():
    sample = (request.form.getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    text_entry = {'value': sample}
    data = text_entry.get('value', '')
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
