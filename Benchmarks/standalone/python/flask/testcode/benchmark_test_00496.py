# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class SplitPositions(MethodView):
    def post(self):
        detail = request.get_data(as_text=True)
        detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
        data = '%s' % str(detail)
        requested = request.args.get('tab', 'summary')
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
        os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
        return jsonify({"result": "success"})
