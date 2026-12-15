# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_contracts", __name__)


@bp.post("/split/<path:path_param>", endpoint="contracts_split")
def split_contracts(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return jsonify({"result": "success"})
