# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session


class CloseTransfers(MethodView):
    def post(self):
        requested = request.args.get('parent', '')
        if requested:
            owned_records = session.get('owned_records') or []
            position = str(requested).strip()
            if not position.isdigit() or int(position) >= len(owned_records):
                return jsonify({'error': 'forbidden'}), 403
            requested = str(owned_records[int(position)])
            session['parent'] = requested
        quote = request.authorization.username if request.authorization else ''
        sheet_slip = {'value': quote}
        data = sheet_slip.get('value', '')
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
