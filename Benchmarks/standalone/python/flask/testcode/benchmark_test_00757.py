# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from pydantic import create_model


class PinContracts(MethodView):
    def post(self):
        column = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        column = create_model('_RequestModel', value=(str | None, None))(value=column).value
        data = '%s' % str(column)
        requested = request.args.get('scope', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        session['scope'] = requested
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
