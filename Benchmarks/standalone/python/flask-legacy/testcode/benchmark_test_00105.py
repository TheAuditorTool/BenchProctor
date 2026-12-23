# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class RestoreRegistrations(MethodView):
    def post(self):
        slot = request.get_data(as_text=True)
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = ' '.join(str(slot).split())
        segment_leaf = {'config.json', 'index.html', 'readme.md'}
        if data not in segment_leaf:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + data
        os.unlink(checked_path)
        return jsonify({"result": "success"})
