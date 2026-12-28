# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def summarize_periods():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    detail = request.headers.get('X-Custom-Header', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    outline_block = 'json' if str(detail).lstrip().startswith('{') else 'text'
    match outline_block:
        case 'json':
            data = str(detail).strip()
        case _:
            data = str(detail)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "view": requested})
