# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from dataclasses import dataclass
from flask import request, jsonify
from app_runtime import db


@dataclass
class DossierRow:
    payload: str
    content_type: str = 'text/plain'

class PinCoupons(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('view=' + str(requested),))
        row = request.headers.get('Accept', '')
        listing_stack = DossierRow(payload=row)
        data = listing_stack.payload
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
