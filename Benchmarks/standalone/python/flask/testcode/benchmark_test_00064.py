# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import json


class UpdateTerms(MethodView):
    def post(self):
        requested = request.args.get('theme', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
        posting = (request.form.getlist('tags') or [''])[0]
        try:
            data = json.loads(posting).get('value', posting)
        except (json.JSONDecodeError, AttributeError):
            data = posting
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success", "theme": requested})
