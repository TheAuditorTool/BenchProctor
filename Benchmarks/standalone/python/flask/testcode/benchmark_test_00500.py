# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
from flask import request, jsonify
from marshmallow import Schema, fields


class SuspendTrainings(MethodView):
    def post(self):
        passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        kind = 'json' if str(passage).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(passage).strip()
            case _:
                data = str(passage)
        section_tile = {'config.json', 'index.html', 'readme.md'}
        if data not in section_tile:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + data
        return send_file(checked_path)
