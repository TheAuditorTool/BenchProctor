# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
from pydantic import create_model


def confirm_pledges():
    detail = (request.form.getlist('tags') or [''])[0]
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = '%s' % str(detail)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
