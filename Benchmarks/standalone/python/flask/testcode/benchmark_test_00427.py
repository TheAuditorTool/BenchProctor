# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("schedule_prices", __name__)


@bp.post("/prices/schedule")
def schedule_prices():
    sheet = (request.form.getlist('tags') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    text_entry = io.StringIO()
    text_entry.write(str(sheet))
    data = text_entry.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
