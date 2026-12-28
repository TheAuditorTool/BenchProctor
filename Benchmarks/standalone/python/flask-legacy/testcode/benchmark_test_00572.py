# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


class PinVisits(MethodView):
    def post(self):
        requested = request.args.get('audience', 'team')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
        passage = request.cookies.get('session_token', '')
        tile_slip = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(tile_slip)
        passage = tile_slip['value']
        sheet = list(str(passage).split(','))
        sentence = []
        while sheet:
            sentence.append(sheet.pop(0).strip())
        data = ','.join(sentence)
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
