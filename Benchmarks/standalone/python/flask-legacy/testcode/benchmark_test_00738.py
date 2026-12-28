# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


class SubmitTransfers(MethodView):
    def post(self):
        requested = request.args.get('audience', 'team')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
        sentence = request.files['upload'].read().decode('utf-8', 'ignore')
        caption_line = 'json' if str(sentence).lstrip().startswith('{') else 'text'
        match caption_line:
            case 'json':
                data = str(sentence).strip()
            case _:
                data = str(sentence)
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
