# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
from marshmallow import Schema, fields


class ArchiveMenus(MethodView):
    def post(self):
        draft = request.headers.get('Host', '')
        draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
        data = draft if draft else 'default'
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success"})
