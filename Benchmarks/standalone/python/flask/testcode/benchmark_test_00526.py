# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class ExtendChannels(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        element = request.headers.get('X-Custom-Header', '')
        element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
        excerpt_sheet = 'json' if str(element).lstrip().startswith('{') else 'text'
        match excerpt_sheet:
            case 'json':
                data = str(element).strip()
            case _:
                data = str(element)
        sample = str(data)
        if sample[:1] in ('=', '+', '-', '@', '\t', '\r'):
            sample = "'" + sample
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([sample, 'active'])
        return jsonify({"result": "success", "view": requested})
