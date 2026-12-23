# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from marshmallow import Schema, fields


def track_returns():
    chunk = request.headers.get('X-Custom-Header', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    passage_slip = 'json' if str(chunk).lstrip().startswith('{') else 'text'
    match passage_slip:
        case 'json':
            data = str(chunk).strip()
        case _:
            data = str(chunk)
    fragment = str(data)
    if fragment[:1] in ('=', '+', '-', '@', '\t', '\r'):
        fragment = "'" + fragment
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([fragment])
    return jsonify({"result": "success"})
