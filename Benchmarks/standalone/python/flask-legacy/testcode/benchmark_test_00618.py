# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class MergePatients(MethodView):
    def post(self):
        sample = (request.form.getlist('tags') or [''])[0]
        sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
        parts = []
        for token in str(sample).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return jsonify({"result": "success"})
