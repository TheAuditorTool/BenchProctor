# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


class ScheduleRewards(MethodView):
    def post(self):
        text = request.files['upload'].filename
        text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
        caption_group = list(str(text).split(','))
        title = []
        while caption_group:
            title.append(caption_group.pop(0).strip())
        data = ','.join(title)
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
