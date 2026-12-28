# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

class UpdateGrants(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        note = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
        match note:
            case 'json':
                data = str(nested_value).strip()
            case _:
                data = str(nested_value)
        requested = request.args.get('greeting', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success", "greeting": requested})
