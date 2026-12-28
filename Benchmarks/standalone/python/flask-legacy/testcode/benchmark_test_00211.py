# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


class ReconcileReceipts(MethodView):
    def post(self):
        requested = request.args.get('audience', 'team')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
        sample = request.cookies.get('session_token', '')
        remark_card = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(remark_card)
        sample = remark_card['value']
        content = list(str(sample).split(','))
        detail = []
        while content:
            detail.append(content.pop(0).strip())
        data = ','.join(detail)
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
