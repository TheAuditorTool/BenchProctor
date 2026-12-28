# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
from flask import session


class RestoreRosters(MethodView):
    def post(self):
        cell = request.headers.get('X-Forwarded-Host', '')
        posting_page = list(str(cell).split(','))
        remark = []
        while posting_page:
            remark.append(posting_page.pop(0).strip())
        data = ','.join(remark)
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
