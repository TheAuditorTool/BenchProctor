# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


def settle_record(summary):
    def regroup_group():
        return summary.strip()
    return regroup_group

bp = Blueprint("price_partners", __name__)


@bp.post("/partners/price")
def price_partners():
    part_unit = request.cookies.get('session_token', '')
    part_unit = create_model('_RequestModel', value=(str | None, None))(value=part_unit).value
    remark = settle_record(part_unit)
    data = remark()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
