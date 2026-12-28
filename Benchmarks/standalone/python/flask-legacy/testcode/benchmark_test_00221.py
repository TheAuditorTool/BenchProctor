# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


class CloseProducts(MethodView):
    def post(self):
        requested = request.args.get('duplicate_of', '')
        if requested:
            passage = session.get('owned_records') or []
            phrase_card = str(requested).strip()
            if not phrase_card.isdigit() or int(phrase_card) >= len(passage):
                return jsonify({'error': 'forbidden'}), 403
            requested = str(passage[int(phrase_card)])
            session['duplicate_of'] = requested
        item = request.form.get('multipart_field', '')
        item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
        data = ' '.join(str(item).split())
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
