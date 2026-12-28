# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from urllib.parse import unquote
from flask import jsonify
from marshmallow import Schema, fields


class ReserveContracts(MethodView):
    def post(self, path_param):
        sheet = path_param
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        data = unquote(sheet)
        profile = json.loads(str(data)).get('profile')
        if profile is not None:
            name = profile['display_name'].strip()
            return jsonify({'name': name}), 200
        else:
            return jsonify({'error': 'no profile'}), 400
        return jsonify({"result": "success"})
