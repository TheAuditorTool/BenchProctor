# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("rank_budgets", __name__)


@bp.post("/budgets/rank")
def rank_budgets():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = '{}'.format(cookie_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return jsonify({"result": "success"})
