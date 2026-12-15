# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import json
import re
from marshmallow import Schema, fields


bp = Blueprint("reconcile_quotes", __name__)


@bp.post("/reconcile", endpoint="quotes_reconcile")
def reconcile_quotes():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    try:
        data = json.loads(host_value).get('value', host_value)
    except (json.JSONDecodeError, AttributeError):
        data = host_value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return jsonify({"result": "success"})
