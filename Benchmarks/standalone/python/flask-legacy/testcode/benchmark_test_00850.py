# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import subprocess
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


class BatchKits(MethodView):
    def post(self):
        requested = request.args.get('tool', 'date')
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return jsonify({'error': 'forbidden'}), 403
        summary = request.get_data(as_text=True)
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        data = summary.decode('utf-8', 'ignore') if isinstance(summary, bytes) else summary
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return jsonify({"result": "success", "tool": requested})
