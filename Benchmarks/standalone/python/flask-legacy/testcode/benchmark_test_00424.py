# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class PublishPayments(MethodView):
    def post(self):
        sheet = request.authorization.username if request.authorization else ''
        match {'value': sheet}:
            case {'value': data}:
                pass
        requested = request.args.get('scope', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        session['scope'] = requested
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
