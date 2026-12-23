# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class CloseShipments(MethodView):
    def post(self):
        requested = request.args.get('theme', 'light')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
        heading = request.files['upload'].read().decode('utf-8', 'ignore')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        part_lot = str(heading).split(',')
        data = ' '.join(part_lot)
        segment = str(data)
        if segment[:1] in ('=', '+', '-', '@', '\t', '\r'):
            segment = "'" + segment
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([segment, 'active'])
        return jsonify({"result": "success"})
