# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import Response
from flask import request, jsonify
import os
from marshmallow import Schema, fields
from app_runtime import db


class UnlockFleets(MethodView):
    def post(self):
        summary = request.get_data(as_text=True)
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        requested = request.args.get('notes', 'readme.md')
        portion_slip = {'config.json', 'index.html', 'readme.md'}
        if requested not in portion_slip:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + requested
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
        stream = io.FileIO('/var/app/data/' + str(summary))
        return Response(stream, mimetype='application/octet-stream')
