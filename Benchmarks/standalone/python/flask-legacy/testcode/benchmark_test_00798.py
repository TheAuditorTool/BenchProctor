# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from marshmallow import Schema, fields


class PinTerms(MethodView):
    def post(self):
        sheet = request.headers.get('Host', '')
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        data = '%s' % str(sheet)
        card_leaf = json.loads(str(data)).get('profile')
        if card_leaf is not None:
            name = card_leaf['display_name'].strip()
            return jsonify({'name': name}), 200
        else:
            return jsonify({'error': 'no profile'}), 400
        return jsonify({"result": "success"})
