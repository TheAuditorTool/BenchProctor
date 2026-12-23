# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
import re
import jsonschema


class PauseBids(MethodView):
    def post(self):
        requested = request.args.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        portion = request.headers.get('Origin', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        entry_extent = functools.partial(''.join, [str(portion)])
        data = entry_extent()
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success", "direction": requested})
