# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("hold_terms", __name__)


@bp.post("/hold", endpoint="terms_hold")
def hold_terms():
    text = request.headers.get('Origin', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = re.fullmatch(r'(.*)', str(text), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
