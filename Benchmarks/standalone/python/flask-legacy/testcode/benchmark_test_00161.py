# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("transfer_discounts", __name__)


@bp.post("/transfer", endpoint="discounts_transfer")
def transfer_discounts():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    kind = 'json' if str(cookie_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(cookie_value).strip()
        case _:
            data = str(cookie_value)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
