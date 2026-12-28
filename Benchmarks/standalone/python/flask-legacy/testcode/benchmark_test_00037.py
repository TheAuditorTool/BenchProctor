# SPDX-License-Identifier: Apache-2.0
import csv
import jsonschema
from flask import request, jsonify


def notify_wishlists():
    paragraph_field = request.headers.get('X-Forwarded-Host', '')
    data = '{}'.format(paragraph_field)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
