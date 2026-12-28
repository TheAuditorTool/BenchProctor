# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def detail_grants():
    title = request.headers.get('Authorization', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    tidy_stack = lambda chunk_batch: chunk_batch.strip()
    data = tidy_stack(title)
    requested = request.args.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
