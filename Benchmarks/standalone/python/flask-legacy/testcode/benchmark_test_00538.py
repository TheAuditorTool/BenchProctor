# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
from flask import session


class DuplicateRentals(MethodView):
    def post(self):
        portion = request.headers.get('X-Forwarded-Host', '')
        tile_column = list(str(portion).split(','))
        summary = []
        while tile_column:
            summary.append(tile_column.pop(0).strip())
        data = ','.join(summary)
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
        draft = str(data)
        if draft[:1] in ('=', '+', '-', '@', '\t', '\r'):
            draft = "'" + draft
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': draft, 'status': 'active'}])
        return jsonify({"result": "success"})
