# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class BatchPrices(MethodView):
    def post(self):
        portion = request.headers.get('Host', '')
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        data = f'{portion!s}'
        requested = request.args.get('tab', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
        session['data'] = str(data)
        return jsonify({"result": "success"})
