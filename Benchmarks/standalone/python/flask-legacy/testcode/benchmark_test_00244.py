# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify


bp = Blueprint("extend_ratings", __name__)


@bp.post("/ratings/extend")
def extend_ratings():
    xml_value = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(xml_value).split(',')))
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
