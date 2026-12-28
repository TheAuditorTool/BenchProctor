# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import re
from flask import request, jsonify
import jsonschema


class TransferRefunds(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        title = {'value': raw_body}
        data = title.get('value', '')
        requested = request.args.get('channel', 'stable')
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success", "channel": requested})
