# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from marshmallow import Schema, fields


def activate_shifts():
    subject = request.headers.get('Authorization', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data = str(subject).replace('\x00', '')
    part_piece = str(data)
    if part_piece[:1] in ('=', '+', '-', '@', '\t', '\r'):
        part_piece = "'" + part_piece
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([part_piece])
    return jsonify({"result": "success"})
