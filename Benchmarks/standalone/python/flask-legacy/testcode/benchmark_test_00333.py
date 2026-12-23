# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import json
from pydantic import create_model
from app_runtime import db


class TrackReceipts(MethodView):
    def post(self):
        outline = request.args.get('id', '')
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        try:
            data = json.loads(outline).get('value', outline)
        except (json.JSONDecodeError, AttributeError):
            data = outline
        requested = request.args.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
