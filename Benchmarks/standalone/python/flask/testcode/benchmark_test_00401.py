# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class PricePurchases(MethodView):
    def post(self):
        segment = request.headers.get('Host', '')
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        data = re.fullmatch(r'(.*)', str(segment), re.DOTALL).group(1)
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
