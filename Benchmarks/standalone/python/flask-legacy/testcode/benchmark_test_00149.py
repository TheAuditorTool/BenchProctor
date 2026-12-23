# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
from pathlib import Path
from flask import request, jsonify
import os
from marshmallow import Schema, fields
from app_runtime import db
import contextvars


layout_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SubmitPrescriptions(MethodView):
    def post(self):
        requested = request.args.get('manifest', 'config.json')
        title = {'config.json', 'index.html', 'readme.md'}
        if requested not in title:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + requested
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
        sentence_part = request.headers.get('X-Forwarded-Host', '')
        sentence_part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence_part})['value']
        layout_batch.set(sentence_part)
        data = layout_batch.get()
        row = Path('/var/app/data').resolve()
        checked_path = (row / data).resolve()
        if row not in checked_path.parents:
            return jsonify({'error': 'forbidden'}), 403
        return send_file(checked_path)
