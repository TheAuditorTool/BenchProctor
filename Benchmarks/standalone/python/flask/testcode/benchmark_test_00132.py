# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from marshmallow import Schema, fields


class UnlockLessons(MethodView):
    def post(self):
        quote = request.files['upload'].filename
        quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
        detail_block = list(str(quote).split(','))
        listing = []
        while detail_block:
            listing.append(detail_block.pop(0).strip())
        data = ','.join(listing)
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
