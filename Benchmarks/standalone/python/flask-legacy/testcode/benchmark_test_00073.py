# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def hold_prescriptions():
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    part = request.files['upload'].read().decode('utf-8', 'ignore')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    tile_row = str(part).split(',')
    data = ' '.join(tile_row)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
